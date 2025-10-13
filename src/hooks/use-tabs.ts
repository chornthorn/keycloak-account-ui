import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

interface TabItem {
    name: string;
    value: string;
}

interface UseTabsOptions {
    tabs: TabItem[];
    defaultTab?: string;
    basePath?: string;
}

interface UseTabsReturn {
    activeTab: string;
    handleTabChange: (value: string) => void;
    tabs: TabItem[];
}

export function useTabs({
    tabs,
    defaultTab = tabs[0]?.value || "",
    basePath = ""
}: UseTabsOptions): UseTabsReturn {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    // Initialize activeTab with value from URL or default
    const [activeTab, setActiveTab] = useState(() => {
        const tab = searchParams.get("tab");
        if (tab && tabs.some(t => t.value === tab)) {
            return tab;
        }
        return defaultTab;
    });

    // Update state when URL changes (for programmatic navigation)
    useEffect(() => {
        const tab = searchParams.get("tab");
        if (tab && tabs.some(t => t.value === tab)) {
            setActiveTab(tab);
        } else if (!tab && activeTab !== defaultTab) {
            // Reset to default if no tab param and we're not already on default
            setActiveTab(defaultTab);
        }
    }, [searchParams, tabs, defaultTab, activeTab]);

    // Update URL when tab changes
    const handleTabChange = (value: string) => {
        setActiveTab(value);
        const params = new URLSearchParams(searchParams.toString());

        if (value === defaultTab) {
            // Remove tab param if it's the default tab
            params.delete("tab");
        } else {
            params.set("tab", value);
        }

        const queryString = params.toString();
        const url = basePath + (queryString ? `?${queryString}` : "");

        navigate(url, { replace: true });
    };

    return {
        activeTab,
        handleTabChange,
        tabs,
    };
}
