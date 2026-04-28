import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Translation resources
const resources = {
    en: {
        translation: {
            welcome: "Welcome",
            dynamic_message: "Hello {{name}}, you have {{count}} new messages.",
            language_switcher: "Switch Language",

            // Authentication
            please_sign_in_to_your_account: "Please sign in to your account",
            dont_have_an_account: "Don't have an account?",
            register: "Register",
            copyright: " All rights reserved © 2026 Nefrex",
            privacy_policy: "Privacy Policy",
            headline: "Digital Governance & Operational Excellence",
            email_label: "Email",
            password_label: "Password",
            remember_me: "Remember Me",
            login_button: "Login",
            username_label: "Username",
            username_placeholder: "Enter your username",
            confirm_password_label: "Confirm Password",
            agree_to_terms: "I agree to the terms and conditions",
            register_button: "Register",
            create_account: "Create Account",
            please_fill_in_your_details: "Please fill in your details to get started",
            already_have_an_account: "Already have an account?",
            login_failed: "Login failed. Please check your credentials and try again.",
            email_required: "Sorry, email is required.",
            email_invalid: "Sorry, please enter a valid email address.",
            password_required: "Sorry, password is required.",
            password_too_short: "Sorry, password must be at least 8 characters.",
            username_required: "Sorry, username is required.",
            username_too_short: "Sorry, username must be at least 6 characters.",
            confirm_password_required: "Sorry, confirm password is required.",
            passwords_do_not_match: "Sorry, passwords do not match.",
            register_failed: "Registration failed. Please check your details and try again.",

            // Sidebar Sections
            structure: "Structure",
            operation: "Operation",
            administration: "Administration",

            // Sidebar Items
            home: "Home",
            notifications: "Notifications",
            criteria: "Criteria",
            capabilities: "Capabilities",
            kpis: "KPIs",
            measurements: "Measurements",
            evidence: "Evidence",
            workflow: "Workflow & Tasks",
            users: "Users",
            org_units: "Organizational Units",
            settings: "Settings",
            logout: "Logout",
            version: "Version",

            // Header
            dashboard: "Dashboard",
            login: "Login",
            alerts: "Alerts",
            profile: "Profile",

            // AppLayout
            home_content: "Home Page Content",

            // Common
            search: "Search...",
            save: "Save",
            save_add_another: "Save & Add Another",
            saving: "Saving...",
            cancel: "Cancel",
            close: "Close",
            delete: "Delete",
            active: "Active",
            inactive: "Inactive",
            pending: "Pending",
            loading_data: "Loading data...",
            error_loading: "Error loading data",
            retry: "Retry",
            success_add: "Added successfully!",

            // Maturity Levels
            maturity_low: "Low",
            maturity_medium: "Medium",
            maturity_high: "High",

            // Forms
            code_opt: "Code (Optional)",
            name_en: "Name - English",
            name_ar: "Name - Arabic",
            weight_def: "Priority (Default: 0)",
            status_def: "Status (Default: Active)",
            desc_en: "Description - English (Optional)",
            desc_ar: "Description - Arabic (Optional)",

            // Dashboard
            criteria_performance: "Criteria Performance",
            criterion_name: "Criterion Name",
            maturity_level: "Execution Level",
            view_details: "View Details",
            HIGH: "High",
            MEDIUM: "Medium",
            LOW: "Low",
            high: "High",
            medium: "Medium",
            low: "Low",

            // Standards Page
            standards_title: "Criteria",
            add_standard: "Add Criterion",
            edit_standard: "Edit Criterion",
            add_another_standard: "Add Another Criterion",

            // Capabilities Page
            capabilities_title: "Capabilities",
            add_capability: "Add Capability",
            edit_capability: "Edit Capability",
            add_another_capability: "Add Another Capability",
            standard_label: "Criterion",

            // Standard Card
            edit: "Edit",
            activate_standard: "Activate",
            deactivate_standard: "Deactivate",
            delete_forever: "Delete Forever",
            capabilities_count: "Capabilities",
            indicators_count: "Indicators",
            indicators: "Indicators",
            priority: "Priority",
            importance: "Importance",
            maturity: "Execution",
            undefined: "Undefined",

            // Standard Grid
            no_standards_to_display: "No criteria to display currently.",

            // Criterion Modal
            criterion_details: "Criterion Details",
            loading_details: "Loading details...",
            error_loading_details: "Failed to load criterion data. Please try again later.",
            relative_weight: "Relative Weight",
            no_description: "No description available for this criterion.",

            // Capabilities Page
            capability_one: "One Capability",
            capability_two: "Two Capabilities",
            capability_many: "{{count}} Capabilities",
            capability_other: "{{count}} Capabilities",
            no_capabilities_display: "No capabilities for active criteria to display currently.",
            activate_capability: "Activate",
            deactivate_capability: "Deactivate",

            // Validations
            will_generate_code_automatically: "Code will be generated automatically",
            code_format_error: "Code must be in format CAP-0001",
            code_already_exists: "This code is already in use",
            code_verified: "Code verified",
            name_required: "Sorry, capability name is required",
            name_alphanumeric_error: "Name must contain only letters or numbers",
            name_already_exists: "This name is already in use",
            name_verified: "Name verified",
            standard_required: "Sorry, criterion is required",
            standard_verified: "Criterion verified",
            weight_default_msg: "Priority will be saved as '0' automatically",
            weight_verified: "Priority verified",
            status_default_msg: "Status will be saved as 'Active' automatically",
            status_verified: "Status verified",
            desc_verified: "Description verified",

            crit_code_format_error: "Code must be in format CRIT-0001",
            crit_name_required: "Sorry, criterion name is required",
            crit_en_name_exists: "This English name is already in use for another criterion",
            crit_ar_name_exists: "This Arabic name is already in use for another criterion",
            crit_weight_default_msg: "Priority will be saved as '0' automatically",
            crit_weight_verified: "Priority verified",

            // Measurements Page
            measurements_title: "Measurements",
            add_measurement: "Add Measurement",
            edit_measurement: "Edit Measurement",
            no_active_measurements: "No active measurements",
            loading_your_data: "Loading your data...",
            save_measurement: "Save Measurement",
            measurement_name: "Name",
            measurement_type: "Type",
            status_active: "Active",
            status_inactive: "Inactive",
            activate_measurement: "Activate",
            deactivate_measurement: "Deactivate",
            delete_measurement: "Delete",
            measurement_name_required: "Measurement name is required",
            measurement_type_required: "Measurement type is required",
            measurement_status_required: "Measurement status is required",
            measurement_name_ar_required: "Measurement name in Arabic is required",
            measurement_type_ar_required: "Measurement type in Arabic is required",
            activate: "Activate",
            deactivate: "Deactivate",
            arabic: "Arabic",

            // KPIs Page
            kpi_title: "KPIs",
            add_kpi: "Add KPI",
            edit_kpi: "Edit KPI",
            code: "Code",
            optional: "Optional",
            english: "English",
            description: "Description",
            target: "Target",
            value: "Value",
            formula: "Formula",
            tolerance: "Tolerance",
            preferred_trend_positive: "Trend Positive",
            preferred_trend_negative: "Trend Negative",
            frequency_daily: "Daily",
            frequency_weekly: "Weekly",
            frequency_monthly: "Monthly",
            frequency_yearly: "Annually",
            frequency: "Frequency",
            daily: "Daily",
            monthly: "Monthly",
            weekly: "Weekly",
            yearly: "Annually",
            no_description_available: "No description available",
            no_change: "No change",
            view: "View",
            no_kpis_found: "No KPIs found",
            name: "Name",

            // KPI Validations
            is_required: "is required",
            kpi_name: "KPI name",
            kpi_name_ar: "KPI name (Arabic)",
            kpi_frequency: "KPI frequency",
            kpi_preferred_trend: "Preferred trend",
            kpi_measurement_unit_id: "Measurement unit",
            kpi_formula: "KPI formula",
            kpi_status: "KPI status",

            // Settings Page
            dark_mode: "Dark Mode",
            language: "Language",
        },
    },
    ar: {
        translation: {
            welcome: "مرحباً",
            dynamic_message: "مرحباً {{name}}، لديك {{count}} رسائل جديدة.",
            language_switcher: "تغيير اللغة",

            // Authentication
            please_sign_in_to_your_account: "يرجى تسجيل الدخول إلى حسابك",
            dont_have_an_account: "ليس لديك حساب؟",
            register: "أنشئ حسابك",
            copyright: "جميع الحقوق محفوظة © 2026 Nefrex",
            privacy_policy: "سياسة الخصوصية",
            headline: "نظام إدارة التميز الحكومي",
            email_label: "البريد الإلكتروني",
            password_label: "كلمة المرور",
            remember_me: "تذكرني",
            login_button: "تسجيل الدخول",
            username_label: "اسم المستخدم",
            username_placeholder: "أدخل اسم المستخدم",
            confirm_password_label: "تأكيد كلمة المرور",
            agree_to_terms: "أوافق على الشروط والأحكام",
            register_button: "تسجيل",
            create_account: "إنشاء حساب",
            please_fill_in_your_details: "يرجى ملء بياناتك للبدء",
            already_have_an_account: "هل لديك حساب بالفعل؟",
            login_failed: "فشل تسجيل الدخول. يرجى التحقق من بياناتك والمحاولة مرة أخرى.",
            email_required: ".عذراً، البريد الإلكتروني مطلوب",
            email_invalid: ".عذراً، يرجى إدخال بريد إلكتروني صالح",
            password_required: ".عذراً، كلمة المرور مطلوبة",
            password_too_short: ".عذراً، يجب أن تكون كلمة المرور 8 أحرف على الأقل",
            username_required: ".عذراً، اسم المستخدم مطلوب",
            username_too_short: ".عذراً، يجب أن يكون اسم المستخدم 6 أحرف على الأقل",
            confirm_password_required: ".عذراً، تأكيد كلمة المرور مطلوب",
            passwords_do_not_match: ".عذراً، كلمات المرور غير متطابقة",
            register_failed: "فشل التسجيل. يرجى التحقق من بياناتك والمحاولة مرة أخرى.",

            // Sidebar Sections
            structure: "الهيكلية",
            operation: "التشغيل",
            administration: "الإدارة",

            // Sidebar Items
            home: "الصفحة الرئيسية",
            notifications: "الإشعارات",
            criteria: "المعايير",
            capabilities: "القدرات",
            kpis: "مؤشرات الأداء",
            measurements: "القياسات",
            evidence: "الأدلة",
            workflow: "المهام وسير العمل",
            users: "المستخدمين",
            org_units: "الوحدات التنظيمية",
            settings: "الإعدادات",
            logout: "تسجيل الخروج",
            version: "الإصدار",

            // Header
            dashboard: "لوحة التحكم",
            login: "تسجيل الدخول",
            alerts: "التنبيهات",
            profile: "الملف الشخصي",

            // AppLayout
            home_content: "محتوى الصفحة الرئيسية",

            // Common
            search: "بحث...",
            save: "حفظ",
            save_add_another: "حفظ وإضافة آخر",
            saving: "جاري الحفظ...",
            cancel: "إلغاء",
            close: "إغلاق",
            delete: "حذف",
            active: "نشط",
            inactive: "غير نشط",
            pending: "قيد الانتظار",
            loading_data: "جاري تحميل البيانات...",
            error_loading: "حدث خطأ أثناء تحميل البيانات",
            retry: "إعادة المحاولة",
            success_add: "تمت الإضافة بنجاح!",

            // Maturity Levels
            maturity_low: "منخفض",
            maturity_medium: "متوسط",
            maturity_high: "مرتفع",

            // Forms
            code_opt: "الكود (اختياري)",
            name_en: "الاسم - إنجليزي",
            name_ar: "الاسم - عربي",
            weight_def: "الأهمية (تلقائي: 0)",
            status_def: "الحالة (تلقائي: نشط)",
            desc_en: "الوصف - إنجليزي (اختياري)",
            desc_ar: "الوصف - عربي (اختياري)",

            // Dashboard
            criteria_performance: "أداء المعايير",
            criterion_name: "اسم المعيار",
            maturity_level: "مستوى التنفيذ",
            view_details: "عرض التفاصيل",
            HIGH: "مرتفع",
            MEDIUM: "متوسط",
            LOW: "منخفض",
            high: "مرتفع",
            medium: "متوسط",
            low: "منخفض",

            // Standards Page
            standards_title: "المعايير",
            add_standard: "إضافة معيار",
            edit_standard: "تعديل معيار",
            add_another_standard: "إضافة معيار آخر",

            // Capabilities Page
            capabilities_title: "القدرات",
            add_capability: "إضافة قدرة",
            edit_capability: "تعديل قدرة",
            add_another_capability: "إضافة قدرة أخرى",
            standard_label: "المعيار",

            // Standard Card
            edit: "تعديل",
            activate_standard: "تنشيط",
            deactivate_standard: "تعطيل",
            delete_forever: "حذف نهائي",
            capabilities_count: "القدرات",
            indicators_count: "المؤشرات",
            indicators: "المؤشرات",
            priority: "الأهمية",
            importance: "الأهمية",
            maturity: "التنفيذ",
            undefined: "غير محدد",

            // Standard Grid
            no_standards_to_display: "لا توجد معايير للعرض حالياً.",

            // Criterion Modal
            criterion_details: "تفاصيل المعيار",
            loading_details: "جاري تحميل التفاصيل...",
            error_loading_details: "فشل في تحميل بيانات المعيار. يرجى المحاولة لاحقاً.",
            no_description: "لا يوجد وصف متاح لهذا المعيار.",

            // Capabilities Page
            capability_one: "قدرة واحدة",
            capability_two: "قدرتان",
            capability_many: "{{count}} قدرات",
            capability_other: "{{count}} قدرة",
            no_capabilities_display: "لا توجد قدرات لمعايير نشطة للعرض حالياً.",
            activate_capability: "تنشيط",
            deactivate_capability: "تعطيل",

            // Validations
            will_generate_code_automatically: "سيتم انشاء الكود تلقائياً",
            code_format_error: "يجب أن يكون الكود بالصيغة CAP-0001",
            code_already_exists: "هذا الكود مستخدم مسبقاً",
            code_verified: "تم التحقق من الكود",
            name_required: "عذراً، يجب إدخال اسم القدرة",
            name_alphanumeric_error: "يجب أن يحتوي الاسم على حروف أو أرقام فقط",
            name_already_exists: "هذا الاسم مستخدم مسبقا",
            name_verified: "تم التحقق من الاسم",
            standard_required: "عذراً، يجب اختيار معيار",
            standard_verified: "تم التحقق من المعيار",
            weight_default_msg: "سيتم حفظ الأهمية كـ '0' تلقائياً",
            weight_verified: "تم التحقق من الأهمية",
            status_default_msg: "سيتم حفظ الحالة كـ 'نشط' تلقائياً",
            status_verified: "تم التحقق من الحالة",
            desc_verified: "تم التحقق من الوصف",

            crit_code_format_error: "يجب أن يكون الكود بالصيغة CRIT-0001",
            crit_name_required: "عذراً، يجب إدخال اسم المعيار",
            crit_en_name_exists: "هذا الاسم الإنجليزي مستخدم مسبقاً في معيار آخر",
            crit_ar_name_exists: "هذا الاسم العربي مستخدم مسبقاً في معيار آخر",
            crit_weight_default_msg: "سيتم حفظ الأهمية كـ '0' تلقائياً",
            crit_weight_verified: "تم التحقق من الأهمية",

            // Measurements Page
            measurements_title: "القياسات",
            add_measurement: "إضافة قياس",
            edit_measurement: "تعديل قياس",
            no_active_measurements: "لا توجد قياسات نشطة",
            loading_your_data: "جاري تحميل بياناتك...",
            save_measurement: "حفظ القياس",
            measurement_name: "اسم القياس",
            measurement_type: "نوع القياس",
            status_active: "نشط",
            status_inactive: "غير نشط",
            activate_measurement: "تنشيط",
            deactivate_measurement: "تعطيل",
            delete_measurement: "حذف",
            measurement_name_required: "عذراً، يجب إدخال اسم القياس",
            measurement_type_required: "عذراً، يجب إدخال نوع القياس",
            measurement_status_required: "عذراً، يجب إدخال حالة القياس",
            measurement_name_ar_required: "عذراً، يجب إدخال اسم القياس بالعربية",
            measurement_type_ar_required: "عذراً، يجب إدخال نوع القياس بالعربية",
            deactivate: "تعطيل",
            activate: "تنشيط",
            arabic: "عربي",

            // KPIs Page
            kpi_title: "مؤشرات الأداء",
            add_kpi: "إضافة مؤشر أداء",
            edit_kpi: "تعديل مؤشر أداء",
            code: "الكود",
            optional: "اختياري",
            english: "إنجليزي",
            description: "الوصف",
            target: "الهدف",
            value: "القيمة",
            formula: "المعادلة",
            tolerance: "هامش التفاوت",
            preferred_trend_positive: "النمط تزايد",
            preferred_trend_negative: "النمط تناقص",
            frequency_daily: "يومي",
            frequency_weekly: "أسبوعي",
            frequency_monthly: "شهري",
            frequency_yearly: "سنوي",
            frequency: "التكرار",
            daily: "يومي",
            monthly: "شهري",
            weekly: "أسبوعي",
            yearly: "سنوي",
            no_description_available: "لا يوجد وصف متاح",
            no_change: "لا يوجد تغيير",
            view: "عرض",
            no_kpis_found: "لا يوجد مؤشرات متاحة",
            name: "الاسم",

            // KPI Validations
            is_required: "مطلوب",
            kpi_name: "اسم مؤشر الأداء",
            kpi_name_ar: "اسم مؤشر الأداء بالعربية",
            kpi_frequency: "تكرار المؤشر",
            kpi_preferred_trend: "النمط المفضل",
            kpi_measurement_unit_id: "وحدة القياس",
            kpi_formula: "معادلة المؤشر",
            kpi_status: "حالة المؤشر",

            // Settings Page
            dark_mode: "المظهر الداكن",
            language: "اللغة",
        },
    },
};

i18n.use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: "ar",
        interpolation: {
            escapeValue: false,
        },
        detection: {
            order: ["localStorage", "navigator"],
            lookupLocalStorage: "i18nextLng",
            caches: ["localStorage"],
        },
    });

export default i18n;
