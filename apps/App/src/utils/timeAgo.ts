const timeAgo = (timestampz: string) => {
    const date = new Date(timestampz);
    const now = new Date();

    const diffInSeconds = Math.round((date.getTime() - now.getTime()) / 1000);

    const units = [
        { name: 'day', amount: 86400 },
        { name: 'hour', amount: 3600 },
        { name: 'minute', amount: 60 }
    ];

    for (const unit of units) {
        if (Math.abs(diffInSeconds) >= unit.amount) {
            const value = Math.round(diffInSeconds / unit.amount);
            const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'always' });
            return rtf.format(value, (unit.name as Intl.RelativeTimeFormatUnit));
        }
    }

    return 'just now';
};

export { timeAgo };