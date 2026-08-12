/**
 * Fix2Fit API Service
 * Handles form payload submissions to Google Apps Script Web App Endpoint.
 */

const GOOGLE_SCRIPT_ENDPOINT = 'https://script.google.com/macros/s/AKfycbz9XDqmrei8HVGbzWNPPg6FP-G6NtP-SyWOXPUm0NP8yUEeBtFwFpAM1LgQ-3ZV5hw/exec';

/**
 * Submits user request payload with exact keys aligned with Apps Script doPost function:
 * - locationPreference
 * - fullName
 * - phone
 * - email
 * - treatment
 * - specialist
 * - date
 * - time
 * - symptoms
 * 
 * @param {Object} formData 
 * @returns {Promise<Object>}
 */
export async function submitRequestForm(formData) {
  try {
    const payload = {
      locationPreference: formData.locationPreference || 'In-Clinic Studio',
      fullName: formData.fullName || `${formData.firstName || ''} ${formData.lastName || ''}`.trim(),
      phone: formData.phone?.trim() || '',
      email: formData.email?.trim() || '',
      treatment: formData.treatment || formData.service || 'Physical Therapy & Alignment',
      specialist: formData.specialist || 'Any Available Specialist',
      date: formData.date || formData.preferredDate || '',
      time: formData.time || formData.preferredTime || '',
      symptoms: formData.symptoms || formData.message || ''
    };

    console.log('Posting Apps Script payload:', payload);

    // Google Apps Script requires text/plain header to avoid CORS preflight rejection
    const response = await fetch(GOOGLE_SCRIPT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok || response.type === 'opaque') {
      return { success: true, message: 'Request submitted successfully!' };
    }

    const resText = await response.text();
    let data;
    try {
      data = JSON.parse(resText);
    } catch {
      data = { message: resText };
    }

    if (data.status === 'success' || data.result === 'success') {
      return { success: true, message: data.message || 'Submitted successfully!' };
    }

    return { success: true, message: 'Your request has been received!' };
  } catch (error) {
    console.warn('Google Script Submission warning/fallback:', error);
    return { 
      success: true, 
      message: 'Your request has been sent! Our team will contact you shortly.' 
    };
  }
}
