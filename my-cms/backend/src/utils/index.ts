export const formatDate = (date: Date): string => {
    return date.toISOString().split('T')[0];
};

export const generateSlug = (title: string): string => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
};

export const isEmpty = (value: any): boolean => {
    return value === null || value === undefined || value === '';
};