import React, { useMemo, useEffect, useState } from 'react';
import { Loader2, AlertCircle } from "lucide-react";
import ActivityItem from './ActivityItem';

export default function ActivityLog() {

    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const res = await fetch('/api/activities.json');

                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }

                const data = await res.json();
                setActivities(data);
            } catch (err) {
                console.error("Error fetching data:", err);
                setError("فشل في تحميل البيانات. يرجى المحاولة مرة أخرى.");
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    const sortedActivities = useMemo(() => {
        return [...activities].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }, [activities]);

    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center h-64 text-neutral-500 gap-3">
                <Loader2 className="animate-spin text-primary-500" size={32} />
                <p className="text-sm font-medium">جاري تحميل البيانات...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-red-600 bg-red-50 rounded-lg border border-red-200">
                <AlertCircle size={32} className="mb-2" />
                <p>{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="mt-4 text-sm underline hover:text-red-700"
                >
                    إعادة المحاولة
                </button>
            </div>
        );
    }

    if (!activities || activities.length === 0) {
        return (
            <div className="w-full max-w-2xl bg-white border border-neutral-200 rounded-lg shadow-sm overflow-hidden">
                {/* Header */}
                <div className="px-6 py-4 border-b border-neutral-200 bg-neutral-50 sticky top-0 z-10">
                    <h3 className="text-lg font-semibold text-neutral-900">سجل النشاطات الأخيرة</h3>
                </div>

                <div className="p-6 text-center text-neutral-500 border border-neutral-200 bg-white">
                    <p>لا توجد نشاطات حديثة.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-2xl bg-white border border-neutral-200 rounded-lg shadow-sm overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b border-neutral-200 bg-neutral-50 sticky top-0 z-10">
                <h3 className="text-lg font-semibold text-neutral-900">سجل النشاطات الأخيرة</h3>
            </div>

            {/* List */}
            <ul className="divide-y divide-neutral-200" role="list" aria-label="Activity Feed">
                {sortedActivities.map((activity) => (
                    <ActivityItem key={activity.id} activity={activity} />
                ))}
            </ul>
        </div>
    );
};
