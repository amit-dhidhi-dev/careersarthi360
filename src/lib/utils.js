// CareerSarthi360 — Utility Functions

// Format salary — ₹25,000
export function formatSalary(amount) {
    if (!amount) return 'N/A';
    return '₹' + amount.toLocaleString('en-IN');
}

// Format salary range — ₹25,000 - ₹45,000
export function formatSalaryRange(min, max) {
    if (!min && !max) return 'As per interview';
    if (min && max) return `${formatSalary(min)} - ${formatSalary(max)}`;
    if (min) return `${formatSalary(min)}+`;
    return `Up to ${formatSalary(max)}`;
}

// Days remaining from now
export function daysRemaining(dateStr) {
    if (!dateStr) return null;
    const target = new Date(dateStr);
    const now = new Date();
    const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
    return diff;
}

// Format date — 25 Aug 2025
export function formatDate(dateStr) {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
}

// Format date Hindi — 25 अगस्त 2025
export function formatDateHi(dateStr) {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    return date.toLocaleDateString('hi-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

// Relative time — 2 days ago
export function timeAgo(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    if (seconds < 60) return 'अभी अभी';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} मिनट पहले`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} घंटे पहले`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} दिन पहले`;
    if (days < 30) return `${Math.floor(days / 7)} हफ्ते पहले`;
    return `${Math.floor(days / 30)} महीने पहले`;
}

// Format large numbers — 12,345 or 1.2L
export function formatCount(num) {
    if (!num) return '0';
    if (num >= 10000000) return (num / 10000000).toFixed(1) + ' Cr';
    if (num >= 100000) return (num / 100000).toFixed(1) + ' L';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toLocaleString('en-IN');
}

// Get education label
export function getEducationLabel(level) {
    const labels = {
        tenth: '10th Pass',
        twelfth: '12th Pass',
        diploma: 'Diploma',
        graduation: 'Graduation',
        post_graduation: 'Post Graduation',
        phd: 'PhD',
    };
    return labels[level] || level;
}

// Get experience label
export function getExperienceLabel(min, max) {
    if (min === 0 && max <= 1) return 'Fresher';
    if (min === 0) return `0-${max} Years`;
    return `${min}-${max} Years`;
}

// Truncate text
export function truncate(text, maxLength = 120) {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// Generate slug
export function slugify(text) {
    return text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

// Get vacancy status color and label
export function getStatusInfo(status) {
    const map = {
        active: { label: 'Active', labelHi: 'चालू', class: 'badge-active' },
        upcoming: { label: 'Upcoming', labelHi: 'आगामी', class: 'badge-upcoming' },
        closed: { label: 'Closed', labelHi: 'बंद', class: 'badge-closed' },
        result_declared: { label: 'Result Out', labelHi: 'रिज़ल्ट आया', class: 'badge-active' },
        cancelled: { label: 'Cancelled', labelHi: 'रद्द', class: 'badge-closed' },
    };
    return map[status] || { label: status, labelHi: status, class: 'badge-closed' };
}

// 7th Pay Commission Salary Calculator
export function calculateSalary(payLevel, cityCategory = 'X') {
    // Pay matrix — basic pay for each level (index 1 in the matrix)
    const payMatrix = {
        1: 18000, 2: 19900, 3: 21700, 4: 25500, 5: 29200,
        6: 35400, 7: 44900, 8: 47600, 9: 53100, 10: 56100,
        11: 67700, 12: 78800, 13: 123100, 14: 144200,
        15: 182200, 16: 205400, 17: 225000, 18: 250000,
    };

    const basic = payMatrix[payLevel] || 0;
    const daPercent = 50; // Current DA (updates quarterly)
    const da = Math.round(basic * daPercent / 100);

    const hraPercents = { X: 24, Y: 16, Z: 8 };
    const hraPercent = hraPercents[cityCategory] || 24;
    const hra = Math.round(basic * hraPercent / 100);

    const ta = payLevel <= 8 ? 3600 : 7200;
    const gross = basic + da + hra + ta;

    // Deductions
    const nps = Math.round(basic * 10 / 100);
    const cghs = payLevel <= 5 ? 250 : payLevel <= 10 ? 450 : payLevel <= 13 ? 650 : 1000;
    const profTax = 200;
    const totalDeductions = nps + cghs + profTax;

    const netSalary = gross - totalDeductions;

    return {
        basic, da, daPercent, hra, hraPercent, ta, gross,
        nps, cghs, profTax, totalDeductions, netSalary,
        payLevel, cityCategory,
    };
}

// Age Calculator for Government Exams
export function calculateAge(dob, cutoffDate) {
    const birth = new Date(dob);
    const cutoff = cutoffDate ? new Date(cutoffDate) : new Date();

    let years = cutoff.getFullYear() - birth.getFullYear();
    let months = cutoff.getMonth() - birth.getMonth();
    let days = cutoff.getDate() - birth.getDate();

    if (days < 0) {
        months--;
        days += new Date(cutoff.getFullYear(), cutoff.getMonth(), 0).getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    return { years, months, days };
}

// Check eligibility
export function checkEligibility(userAge, minAge, maxAge, category = 'general') {
    const relaxation = {
        general: 0, ews: 0, obc: 3, sc: 5, st: 5, ph: 10, ex_servicemen: 3,
    };

    const effectiveMaxAge = maxAge + (relaxation[category] || 0);
    const eligible = userAge >= minAge && userAge <= effectiveMaxAge;

    return {
        eligible,
        effectiveMaxAge,
        relaxationYears: relaxation[category] || 0,
        message: eligible
            ? `✅ आप eligible हैं (आपकी उम्र: ${userAge} वर्ष, अधिकतम: ${effectiveMaxAge} वर्ष)`
            : `❌ आप eligible नहीं हैं (आपकी उम्र: ${userAge} वर्ष, अधिकतम: ${effectiveMaxAge} वर्ष)`,
    };
}
