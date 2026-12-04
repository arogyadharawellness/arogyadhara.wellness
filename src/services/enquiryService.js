/**
 * Frontend-only enquiry & contact submission service.
 *
 * ARCHITECTURE NOTE FOR FUTURE BACKEND INTEGRATION:
 * Replace the simulated Promise bodies inside `submitAppointmentEnquiry` and
 * `submitContactMessage` with your REST API, Supabase, or backend endpoint call.
 * No UI components need to change when migrating to a live backend.
 */

const SIMULATED_DELAY_MS = 650;

export function validateMobile(mobile) {
  const digits = mobile.replace(/\D/g, '');
  // Accept 10-digit Indian mobile numbers starting with 6-9, or 12-digit starting with 91
  const normalized = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(normalized);
}

export function isDateNotInPast(dateStr) {
  if (!dateStr) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const chosen = new Date(`${dateStr}T00:00:00`);
  return !Number.isNaN(chosen.getTime()) && chosen >= today;
}

/**
 * Simulates submitting an appointment enquiry locally.
 * Does NOT persist to any database or confirm a live booking.
 */
export async function submitAppointmentEnquiry(payload) {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));

  if (!payload || !payload.fullName || !payload.mobile || !payload.service) {
    throw new Error('INVALID_PAYLOAD');
  }

  return {
    simulated: true,
    status: 'ENQUIRY_SIMULATED',
    referenceCode: `AD-SIM-${Math.floor(1000 + Math.random() * 9000)}`,
    submittedAt: new Date().toISOString(),
    payload,
  };
}

/**
 * Simulates submitting a general contact message locally.
 */
export async function submitContactMessage(payload) {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));

  if (!payload || !payload.fullName || !payload.mobile || !payload.message) {
    throw new Error('INVALID_PAYLOAD');
  }

  return {
    simulated: true,
    status: 'MESSAGE_SIMULATED',
    submittedAt: new Date().toISOString(),
    payload,
  };
}
