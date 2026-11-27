// ============================================================================
// EDUCAST I18N SYSTEM (English & Hindi)
// Human, calm, slightly dry tone of voice
// ============================================================================

export type SupportedLanguage = "en" | "hi";

export interface Translations {
  appName: string;
  tagline: string;
  tabs: {
    today: string;
    week: string;
    alerts: string;
    me: string;
  };
  today: {
    nextUp: string;
    todaySchedule: string;
    nowIndicator: string;
    leaveBy: string;
    inMinutes: string;
    allCaughtUp: string;
    allCaughtUpSub: string;
    pullDownTomorrow: string;
    tomorrowFirst: string;
    offlineMode: string;
    offlineSub: string;
  };
  stamps: {
    cancelled: string;
    roomChanged: string;
    moved: string;
    online: string;
    extraClass: string;
  };
  microcopy: {
    nothingTill: string;
    breathe: string;
    roomChangedDry: string;
    cancelledDry: string;
    leaveImmediately: string;
    freeWindow: string;
    chaiBreak: string;
    canteen: string;
    library: string;
    sevenDaysOnTime: string;
  };
  details: {
    markAttended: string;
    runningLate: string;
    flagProf: string;
    profNotArrived: string;
    muteSubject: string;
    notes: string;
    faculty: string;
    room: string;
    building: string;
    assignmentsPinned: string;
  };
  broadcast: {
    title: string;
    subtitle: string;
    selectLecture: string;
    changeType: string;
    newRoom: string;
    notePrompt: string;
    previewTitle: string;
    sendButton: string;
    undoWindow: string;
    undoneNotice: string;
    secondsRemaining: string;
  };
  me: {
    title: string;
    preferences: string;
    notificationChannel: string;
    reminderStyle: string;
    walkingTime: string;
    quietHours: string;
    examMode: string;
    holidayMode: string;
    attendanceTarget: string;
    attendanceSummary: string;
    classesCanSkip: string;
    mustAttend: string;
    exportIcs: string;
    exportData: string;
    deleteAccount: string;
    switchUser: string;
  };
  admin: {
    title: string;
    subtitle: string;
    systemHealth: string;
    sent: string;
    delivered: string;
    failed: string;
    retries: string;
    uptime: string;
    importTimetable: string;
    uploadCsv: string;
    uploadPhotoOcr: string;
    ocrCorrectionTitle: string;
    verifyAndCommit: string;
  };
}

export const translations: Record<SupportedLanguage, Translations> = {
  en: {
    appName: "Educast",
    tagline: "A printed railway timetable that came alive.",
    tabs: {
      today: "Today",
      week: "Week",
      alerts: "Alerts",
      me: "Me",
    },
    today: {
      nextUp: "Next Up",
      todaySchedule: "Today's Schedule",
      nowIndicator: "NOW",
      leaveBy: "Leave by",
      inMinutes: "in",
      allCaughtUp: "You're all caught up for today.",
      allCaughtUpSub: "No more lectures. Head back to hostel or library.",
      pullDownTomorrow: "Pull down for tomorrow's first lecture",
      tomorrowFirst: "Tomorrow's First Lecture",
      offlineMode: "Offline mode",
      offlineSub: "Showing cached timetable. Changes sync when online.",
    },
    stamps: {
      cancelled: "CANCELLED",
      roomChanged: "ROOM CHANGED",
      moved: "RESCHEDULED",
      online: "ONLINE",
      extraClass: "EXTRA CLASS",
    },
    microcopy: {
      nothingTill: "Nothing till",
      breathe: "Breathe.",
      roomChangedDry: "Room changed. Same professor, new walls.",
      cancelledDry: "Cancelled. Go home or go library.",
      leaveImmediately: "Leave immediately.",
      freeWindow: "free",
      chaiBreak: "Chai break at Nescafe?",
      canteen: "Canteen or catch breath?",
      library: "Library reading room or quiet work.",
      sevenDaysOnTime: "7 days on time.",
    },
    details: {
      markAttended: "Mark Attended",
      runningLate: "Running Late (inform rep)",
      flagProf: "Prof Hasn't Arrived",
      profNotArrived: "Prof has not arrived",
      muteSubject: "Mute alerts for this subject",
      notes: "Lecture Notes",
      faculty: "Faculty",
      room: "Room",
      building: "Building",
      assignmentsPinned: "Pinned Deadlines",
    },
    broadcast: {
      title: "Broadcast Change",
      subtitle: "Send verified timetable change to batch in 10 seconds.",
      selectLecture: "Select Lecture",
      changeType: "What changed?",
      newRoom: "New Room Code",
      notePrompt: "One-line note (e.g. Lab projector down)",
      previewTitle: "WhatsApp Message Preview",
      sendButton: "Broadcast to Batch",
      undoWindow: "Undo Broadcast",
      undoneNotice: "Broadcast cancelled. Restored previous timetable.",
      secondsRemaining: "s left to undo",
    },
    me: {
      title: "Preferences & Profile",
      preferences: "Settings",
      notificationChannel: "Primary Notification Channel",
      reminderStyle: "Reminder Cadence",
      walkingTime: "Hostel walking time (minutes)",
      quietHours: "Quiet Hours (Night Silence)",
      examMode: "Exam Mode (Only critical changes)",
      holidayMode: "Holiday Mode (Silence all reminders)",
      attendanceTarget: "Minimum Attendance Target",
      attendanceSummary: "Attendance Memory",
      classesCanSkip: "classes you can still skip safely",
      mustAttend: "classes you must attend to recover",
      exportIcs: "Subscribe to Live ICS Calendar",
      exportData: "Download All My Data (JSON)",
      deleteAccount: "Delete Account & Wipe Device",
      switchUser: "Switch Persona (Testing Role)",
    },
    admin: {
      title: "Admin & Operations",
      subtitle: "Batches, OCR imports, and message delivery health.",
      systemHealth: "Delivery Engine Health",
      sent: "Jobs Sent",
      delivered: "Delivered",
      failed: "Failed",
      retries: "Retried",
      uptime: "Uptime",
      importTimetable: "Import Timetable",
      uploadCsv: "Upload CSV Schedule",
      uploadPhotoOcr: "Photo OCR Import",
      ocrCorrectionTitle: "OCR Grid Extraction & Correction",
      verifyAndCommit: "Verify & Commit to Batch",
    },
  },

  hi: {
    appName: "Educast",
    tagline: "रेलवे टाइमटेबल जैसा सटीक और जीवंत कार्यक्रम।",
    tabs: {
      today: "आज",
      week: "सप्ताह",
      alerts: "अलर्ट",
      me: "मेरी प्रोफ़ाइल",
    },
    today: {
      nextUp: "अगली क्लास",
      todaySchedule: "आज का शेड्यूल",
      nowIndicator: "अभी",
      leaveBy: "निकलने का समय",
      inMinutes: "में",
      allCaughtUp: "आज की सभी कक्षाएं समाप्त।",
      allCaughtUpSub: "आगे कोई क्लास नहीं है। हॉस्टल या लाइब्रेरी जाएं।",
      pullDownTomorrow: "कल की पहली क्लास देखने के लिए नीचे खींचें",
      tomorrowFirst: "कल की पहली क्लास",
      offlineMode: "ऑफ़लाइन मोड",
      offlineSub: "कैश्ड टाइमटेबल दिख रहा है। इंटरनेट आने पर सिंक होगा।",
    },
    stamps: {
      cancelled: "रद्द (CANCELLED)",
      roomChanged: "कमरा बदला (ROOM CHANGED)",
      moved: "समय बदला (MOVED)",
      online: "ऑनलाइन (ONLINE)",
      extraClass: "अतिरिक्त क्लास (EXTRA)",
    },
    microcopy: {
      nothingTill: "अगली क्लास",
      breathe: "आराम करें।",
      roomChangedDry: "कमरा बदल गया है। वही प्रोफेसर, नया कमरा।",
      cancelledDry: "क्लास रद्द। हॉस्टल जाएं या लाइब्रेरी।",
      leaveImmediately: "तुरंत निकलें।",
      freeWindow: "खाली समय",
      chaiBreak: "नेस्कैफे पर चाय?",
      canteen: "कैंटीन या थोड़ा आराम?",
      library: "लाइब्रेरी रीडिंग रूम।",
      sevenDaysOnTime: "7 दिन लगातार समय पर।",
    },
    details: {
      markAttended: "उपस्थिति दर्ज करें",
      runningLate: "देरी हो रही है (सीआर को बताएं)",
      flagProf: "प्रोफेसर अभी नहीं आए हैं",
      profNotArrived: "प्रोफेसर कक्षा में नहीं पहुंचे",
      muteSubject: "इस विषय के अलर्ट बंद करें",
      notes: "क्लास नोट्स",
      faculty: "फैकल्टी",
      room: "कमरा",
      building: "भवन",
      assignmentsPinned: "असाइनमेंट डेडलाइन",
    },
    broadcast: {
      title: "परिवर्तन का प्रसारण (Broadcast)",
      subtitle: "10 सेकंड में पूरे बैच को सत्यापित बदलाव भेजें।",
      selectLecture: "क्लास चुनें",
      changeType: "क्या बदलाव हुआ?",
      newRoom: "नया कमरा नंबर",
      notePrompt: "एक पंक्ति का नोट (उदा. प्रोजेक्टर खराब)",
      previewTitle: "व्हाट्सएप संदेश का पूर्वावलोकन",
      sendButton: "बैच को प्रसारित करें",
      undoWindow: "प्रसारण वापस लें (Undo)",
      undoneNotice: "प्रसारण रद्द कर दिया गया।",
      secondsRemaining: "सेकंड शेष",
    },
    me: {
      title: "प्राथमिकताएं एवं सेटिंग्स",
      preferences: "सेटिंग्स",
      notificationChannel: "मुख्य नोटिफिकेशन माध्यम",
      reminderStyle: "रिमाइंडर की आवृत्ति",
      walkingTime: "हॉस्टल से पैदल दूरी (मिनट)",
      quietHours: "शांत समय (रात में म्यूट)",
      examMode: "परीक्षा मोड (केवल अति-आवश्यक अलर्ट)",
      holidayMode: "अवकाश मोड (सभी अलर्ट बंद)",
      attendanceTarget: "न्यूनतम उपस्थिति लक्ष्य (%)",
      attendanceSummary: "उपस्थिति रिकॉर्ड",
      classesCanSkip: "क्लास बिना जोखिम के छोड़ सकते हैं",
      mustAttend: "क्लास 75% हासिल करने के लिए जरूरी",
      exportIcs: "कैलेंडर फीड सब्सक्राइब करें (ICS)",
      exportData: "मेरा डेटा डाउनलोड करें (JSON)",
      deleteAccount: "खाता और डेटा हटाएं",
      switchUser: "यूजर रोल बदलें (परीक्षण हेतु)",
    },
    admin: {
      title: "व्यवस्थापक (Admin)",
      subtitle: "बैच, ओसीआर आयात और संदेश वितरण स्थिति।",
      systemHealth: "डिलीवरी इंजन स्वास्थ्य",
      sent: "भेजे गए संदेश",
      delivered: "डिलीवर हुए",
      failed: "असफल",
      retries: "पुनः प्रयास",
      uptime: "अपटाइम",
      importTimetable: "टाइमटेबल आयात करें",
      uploadCsv: "CSV शेड्यूल अपलोड करें",
      uploadPhotoOcr: "फोटो ओसीआर आयात",
      ocrCorrectionTitle: "ओसीआर ग्रिड मिलान एवं सुधार",
      verifyAndCommit: "सत्यापित कर बैच में जोड़ें",
    },
  },
};
