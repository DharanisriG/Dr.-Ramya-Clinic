<?php
/**
 * Handles submission of the Appointment Booking form (Appointment.html).
 * Validates the data, saves it to the `appointments` table, and redirects
 * back to Appointment.html with a success or error flag so the existing
 * success popup / an alert can inform the visitor.
 */

require_once "db.php";

// Only accept POST requests - anything else just goes back to the form.
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: Appointment.html");
    exit;
}

/**
 * Sends the visitor back to the Appointment page with an error message
 * and stops execution.
 */
function redirect_with_error(string $message): void {
    header("Location: Appointment.html?error=" . urlencode($message) . "#appointmentFormSection");
    exit;
}

// ---------- Collect input ----------
$full_name        = trim($_POST['full_name'] ?? '');
$email            = trim($_POST['email'] ?? '');
$phone            = trim($_POST['phone'] ?? '');
$age              = trim($_POST['age'] ?? '');
$gender           = trim($_POST['gender'] ?? '');
$treatment        = trim($_POST['treatment'] ?? '');
$appointment_date = trim($_POST['appointment_date'] ?? '');
$appointment_time = trim($_POST['appointment_time'] ?? '');
$message          = trim($_POST['message'] ?? '');

// ---------- Server-side validation ----------
// (Mirrors the client-side rules in assets/js/Appointment.js. Server-side
// checks are required because client-side JS can always be bypassed.)
$errors = [];

if (mb_strlen($full_name) < 2) {
    $errors[] = "Please enter a valid full name.";
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Please enter a valid email address.";
}

if (!preg_match('/^[0-9+\-\s]{10,15}$/', $phone)) {
    $errors[] = "Please enter a valid mobile number.";
}

if (!ctype_digit($age) || (int)$age < 1 || (int)$age > 120) {
    $errors[] = "Please enter a valid age between 1 and 120.";
}

$allowed_genders = ['male', 'female', 'other'];
if (!in_array($gender, $allowed_genders, true)) {
    $errors[] = "Please select a valid gender.";
}

$allowed_treatments = [
    'general', 'root-canal', 'implants', 'whitening', 'smile-design',
    'crowns', 'extraction', 'pediatric', 'gum-care', 'cleaning',
    'dentures', 'cosmetic'
];
if (!in_array($treatment, $allowed_treatments, true)) {
    $errors[] = "Please select a valid treatment.";
}

$today = date('Y-m-d');
if ($appointment_date === '' || $appointment_date < $today) {
    $errors[] = "Please choose a valid appointment date (today or later).";
}

if ($appointment_time === '') {
    $errors[] = "Please choose a preferred time.";
}

if (!empty($errors)) {
    redirect_with_error(implode(" ", $errors));
}

// ---------- Insert into the database (prepared statement = no SQL injection) ----------
try {
    $stmt = $conn->prepare(
        "INSERT INTO appointments
            (full_name, email, phone, age, gender, treatment, appointment_date, appointment_time, message)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );

    $age_int = (int) $age;

    $stmt->bind_param(
        "sssisssss",
        $full_name,
        $email,
        $phone,
        $age_int,
        $gender,
        $treatment,
        $appointment_date,
        $appointment_time,
        $message
    );

    $stmt->execute();
    $stmt->close();
    $conn->close();

    // Success -> back to the Appointment page, JS there shows the existing success popup.
    header("Location: Appointment.html?success=1#appointmentFormSection");
    exit;

} catch (mysqli_sql_exception $e) {
    error_log("Appointment insert error: " . $e->getMessage());
    redirect_with_error("Something went wrong while saving your appointment. Please try again.");
}
