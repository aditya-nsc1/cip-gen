export const validateChangeRequest = (data: any) => {
    const errors: string[] = [];

    if (!data.title || typeof data.title !== 'string') {
        errors.push('Title is required and must be a string.');
    }

    if (!data.description || typeof data.description !== 'string') {
        errors.push('Description is required and must be a string.');
    }

    if (!data.impact || typeof data.impact !== 'string') {
        errors.push('Impact is required and must be a string.');
    }

    if (!data.date || !isValidDate(data.date)) {
        errors.push('Date is required and must be a valid date.');
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
};

const isValidDate = (dateString: string) => {
    const date = new Date(dateString);
    return !isNaN(date.getTime());
};