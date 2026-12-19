<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Método no permitido.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot antispam
if (!empty($data['_honey'])) {
    echo json_encode(['success' => true, 'message' => 'Solicitud recibida.']);
    exit;
}

function clean_line(?string $val): string {
    $val = trim((string) $val);
    return str_replace(["\r", "\n"], ' ', $val);
}

$nombre   = clean_line($data['nombre'] ?? '');
$telefono = clean_line($data['telefono'] ?? '');
$correo   = clean_line($data['correo'] ?? '');
$sede     = clean_line($data['sede'] ?? '');
$servicio = clean_line($data['servicio'] ?? '');
$empresa  = clean_line($data['empresa'] ?? '');
$fecha    = clean_line($data['fecha'] ?? '');
$mensaje  = trim((string) ($data['mensaje'] ?? ''));
$asunto   = clean_line($data['asunto'] ?? 'Nueva Solicitud Web - Hospital para Todos');

if ($nombre === '' || $telefono === '' || !filter_var($correo, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Por favor completa nombre, teléfono y un correo válido.']);
    exit;
}

// Destinatarios configurados
$destinatarios = implode(', ', [
    'mercadeo@protegerips.com',
    'gerente@protegerips.com',
    'programas.sistemas2022@gmail.com',
]);

$remitenteEmail = 'sitio@hospitalparatodos.com';
$remitenteNombre = 'Hospital para Todos';

// Construir filas dinámicas solo con campos diligenciados
$campos = [
    'Nombre'   => $nombre,
    'Teléfono' => $telefono,
    'Correo'   => $correo,
    'Sede'     => $sede,
    'Servicio' => $servicio,
];

if ($empresa !== '') {
    $campos['Empresa / Personas'] = $empresa;
}
if ($fecha !== '') {
    $campos['Fecha deseada'] = $fecha;
}
if ($mensaje !== '') {
    $campos['Mensaje'] = $mensaje;
}

$filasHtml = '';
foreach ($campos as $etiqueta => $valor) {
    $k = htmlspecialchars($etiqueta, ENT_QUOTES, 'UTF-8');
    $v = nl2br(htmlspecialchars($valor, ENT_QUOTES, 'UTF-8'));
    $filasHtml .= "<tr>
        <td style=\"padding:12px 16px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#222a78;width:34%;background:#f8fafc;\">{$k}</td>
        <td style=\"padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#1e293b;\">{$v}</td>
    </tr>";
}

date_default_timezone_set('America/Bogota');
$fechaEnvio = date('d/m/Y h:i A');
$asuntoEscapado = htmlspecialchars($asunto, ENT_QUOTES, 'UTF-8');

$cuerpoHtml = "<!doctype html>
<html lang=\"es\">
<head><meta charset=\"UTF-8\"></head>
<body style=\"margin:0;padding:24px;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;\">
  <table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" style=\"max-width:640px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #cbd5e1;\">
    <tr>
      <td style=\"background:linear-gradient(135deg,#222a78,#181e59);padding:24px 28px;color:#ffffff;\">
        <p style=\"margin:0;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#5eead4;font-weight:700;\">Hospital para Todos · Sitio Web</p>
        <h1 style=\"margin:6px 0 0;font-size:20px;line-height:1.3;color:#ffffff;\">{$asuntoEscapado}</h1>
      </td>
    </tr>
    <tr>
      <td style=\"padding:24px 28px;\">
        <p style=\"margin:0 0 16px;font-size:14px;color:#475569;\">Se ha recibido una nueva solicitud desde <strong>https://hospitalparatodos.com/</strong>:</p>
        <table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" style=\"border-collapse:collapse;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;font-size:14px;\">
          {$filasHtml}
        </table>
        <p style=\"margin:18px 0 0;font-size:12px;color:#64748b;\">
          Enviado el {$fechaEnvio} (hora Colombia). Puedes responder directamente a este correo para contactar al solicitante.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>";

$encodedSubject = '=?UTF-8?B?' . base64_encode($asunto) . '?=';
$encodedFromName = '=?UTF-8?B?' . base64_encode($remitenteNombre) . '?=';
$encodedReplyName = '=?UTF-8?B?' . base64_encode($nombre) . '?=';

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8',
    "From: {$encodedFromName} <{$remitenteEmail}>",
    "Reply-To: {$encodedReplyName} <{$correo}>",
    'X-Mailer: HospitalParaTodos-Web',
];

$enviado = @mail(
    $destinatarios,
    $encodedSubject,
    $cuerpoHtml,
    implode("\r\n", $headers),
    "-f {$remitenteEmail}"
);

if ($enviado) {
    echo json_encode(['success' => true, 'message' => '¡Solicitud enviada con éxito! Pronto nos pondremos en contacto contigo.']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'No se pudo enviar el correo desde el servidor. Puedes escribirnos directamente por WhatsApp.']);
}
