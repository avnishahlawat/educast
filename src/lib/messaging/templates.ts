// ============================================================================
// EDUCAST OFFICIAL MESSAGE TEMPLATES (WhatsApp Cloud API & SMS)
// Pre-Approved Utility Category Templates under 300 Characters
// English and Hindi Versions with Clear Dynamic Variables
// ============================================================================

export interface MessageTemplate {
  name: string;
  category: "UTILITY";
  description: string;
  en: {
    header?: string;
    body: string;
    example: Record<string, string>;
  };
  hi: {
    header?: string;
    body: string;
    example: Record<string, string>;
  };
}

export const TEMPLATES: Record<string, MessageTemplate> = {
  // 1. LECTURE REMINDER
  educast_reminder: {
    name: "educast_reminder",
    category: "UTILITY",
    description: "Standard reminder sent at T-30m or T-10m before class starts.",
    en: {
      body: "{{1}}, {{2}} starts at {{3}} in {{4}}. Leave by {{5}} from hostel. Reply 1 to confirm, L if late. Reply STOP to mute.",
      example: {
        "1": "Aarav",
        "2": "Operating Systems",
        "3": "09:00 AM",
        "4": "CS-304",
        "5": "08:52 AM",
      },
    },
    hi: {
      body: "{{1}}, {{2}} की क्लास {{3}} बजे कमरा {{4}} में है। हॉस्टल से {{5}} तक निकलें। पुष्टि के लिए 1, देरी पर L भेजें। STOP से म्यूट करें।",
      example: {
        "1": "आरव",
        "2": "ऑपरेटिंग सिस्टम्स",
        "3": "सुबह 09:00",
        "4": "CS-304",
        "5": "08:52",
      },
    },
  },

  // 2. STARTING NOW
  educast_starting_now: {
    name: "educast_starting_now",
    category: "UTILITY",
    description: "Bell chime sent when class begins.",
    en: {
      body: "{{2}} is starting now in {{3}}. Prof. {{4}} is taking attendance. Reply STOP to opt out.",
      example: {
        "1": "Aarav",
        "2": "Database Systems",
        "3": "Systems Lab 2",
        "4": "Dr. Meenakshi Sharma",
      },
    },
    hi: {
      body: "{{2}} की क्लास अब कमरा {{3}} में शुरू हो रही है। प्रोफेसर {{4}} उपस्थिति ले रहे हैं। STOP से म्यूट करें।",
      example: {
        "1": "आरव",
        "2": "डेटाबेस सिस्टम्स",
        "3": "सिस्टम्स लैब 2",
        "4": "डॉ. मीनाक्षी शर्मा",
      },
    },
  },

  // 3. ROOM CHANGE ALERT
  educast_room_changed: {
    name: "educast_room_changed",
    category: "UTILITY",
    description: "Urgent room change broadcast; bypasses quiet hours within 3 hours.",
    en: {
      body: "ROOM CHANGED: {{2}} at {{3}} has moved to {{4}} (was {{5}}). Note: {{6}}. Reply STOP to opt out.",
      example: {
        "1": "Aarav",
        "2": "Database Systems",
        "3": "10:00 AM",
        "4": "Systems Lab 2",
        "5": "LHC-204",
        "6": "Projector breakdown in LHC",
      },
    },
    hi: {
      body: "कमरा बदला: {{2}} (समय {{3}}) अब कमरा {{4}} में होगी (पहले {{5}})। नोट: {{6}}। STOP से म्यूट करें।",
      example: {
        "1": "आरव",
        "2": "डेटाबेस",
        "3": "10:00 AM",
        "4": "सिस्टम्स लैब 2",
        "5": "LHC-204",
        "6": "LHC का प्रोजेक्टर खराब",
      },
    },
  },

  // 4. CANCELLED ALERT
  educast_cancelled: {
    name: "educast_cancelled",
    category: "UTILITY",
    description: "Urgent cancellation broadcast.",
    en: {
      body: "CANCELLED: {{2}} at {{3}} is cancelled today. {{4}}. You have free time until {{5}}. Reply STOP to opt out.",
      example: {
        "1": "Aarav",
        "2": "Algorithms",
        "3": "02:00 PM",
        "4": "Prof. Sundaram on leave",
        "5": "03:45 PM",
      },
    },
    hi: {
      body: "क्लास रद्द: आज {{3}} बजे की {{2}} क्लास रद्द है। {{4}}। अब आपकी अगली क्लास {{5}} बजे है। STOP से म्यूट करें।",
      example: {
        "1": "आरव",
        "2": "एल्गोरिदम्स",
        "3": "दोपहर 02:00",
        "4": "प्रोफेसर छुट्टी पर हैं",
        "5": "03:45 PM",
      },
    },
  },

  // 5. RESCHEDULED / MOVED
  educast_moved: {
    name: "educast_moved",
    category: "UTILITY",
    description: "Lecture shifted to a new time.",
    en: {
      body: "RESCHEDULED: {{2}} moved from {{3}} to {{4}} in {{5}}. Note: {{6}}. Reply STOP to opt out.",
      example: {
        "1": "Aarav",
        "2": "Computer Networks",
        "3": "11:45 AM",
        "4": "03:30 PM",
        "5": "LHC-101",
        "6": "Extra problem solving session",
      },
    },
    hi: {
      body: "समय बदला: {{2}} क्लास अब {{3}} के बजाय {{4}} बजे कमरा {{5}} में होगी। नोट: {{6}}। STOP से म्यूट करें।",
      example: {
        "1": "आरव",
        "2": "कंप्यूटर नेटवर्क्स",
        "3": "11:45 AM",
        "4": "03:30 PM",
        "5": "LHC-101",
        "6": "अतिरिक्त क्लास",
      },
    },
  },

  // 6. MORNING BRIEF
  educast_morning_brief: {
    name: "educast_morning_brief",
    category: "UTILITY",
    description: "Daily morning overview sent at user's preferred time (e.g. 07:45 AM).",
    en: {
      body: "Good morning {{1}}. Today: {{2}} lectures, first at {{3}} in {{4}}. {{5}}. Leave hostel by {{6}}. Reply STOP to opt out.",
      example: {
        "1": "Aarav",
        "2": "4",
        "3": "09:00 AM",
        "4": "CS-304",
        "5": "Rain likely at 1 PM",
        "6": "08:52 AM",
      },
    },
    hi: {
      body: "सुप्रभात {{1}}। आज {{2}} कक्षाएं हैं, पहली {{3}} बजे कमरा {{4}} में। {{5}}। हॉस्टल से {{6}} तक निकलें। STOP से म्यूट करें।",
      example: {
        "1": "आरव",
        "2": "4",
        "3": "सुबह 09:00",
        "4": "CS-304",
        "5": "दोपहर 1 बजे बारिश की संभावना",
        "6": "08:52 AM",
      },
    },
  },
};

/**
 * Hydrates template string with variable dictionary
 */
export function renderTemplate(
  templateName: string,
  variables: Record<string, string>,
  lang: "en" | "hi" = "en"
): string {
  const tpl = TEMPLATES[templateName];
  if (!tpl) {
    return `Educast alert: ${Object.values(variables).join(" ")}`;
  }

  const rawText = lang === "hi" ? tpl.hi.body : tpl.en.body;
  return rawText.replace(/\{\{(\d+)\}\}/g, (_, key) => variables[key] || "");
}
