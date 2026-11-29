import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Heart,
  Activity,
  MapPin,
  Calendar,
  Clock,
  Pill,
  Shield,
  Users,
  Search,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  PhoneCall,
  Settings,
  Globe,
  Eye,
  X,
  Home,
  MessageSquare,
  Lock,
  Unlock,
  UserCheck,
  AlertOctagon,
  LogIn,
  LogOut,
  User,
  Mail,
  ShieldCheck,
  Sparkles,
  FileText,
  Check,
  RotateCcw,
  HelpCircle,
  ExternalLink,
  Upload,
  Plus,
  Trash2,
  Key,
  Download,
  KeyRound,
  Navigation
} from 'lucide-react';

// ============================================================================
// 1. PURE ZERO-LEAK TRILINGUAL LOCALIZATION DICTIONARY
// ============================================================================
const I18N = {
  uz: {
    appName: "ElderCare",
    tagline: "Kattalar va nuroniylar uchun raqamli tibbiy qulaylik platformasi",
    platformBadge: "RASMIY TIBBIY XIZMAT PLATFORMASI",
    emergencyBtn: "103 SOS / Tez Yordam",
    fontSizeLabel: "Matn o'lchami",
    contrastLabel: "Yuqori Kontrast",
    ttsLabel: "Ovoz",
    signInBtn: "Kirish / Ro'yxatdan o'tish",
    signOutBtn: "Chiqish",
    listenBtn: "Ovozli o'qish",
    stopBtn: "To'xtatish",
    closeBtn: "Yopish",
    cancelBtn: "Bekor qilish",
    saveBtn: "Saqlash",
    deleteBtn: "O'chirish",
    viewBtn: "Ko'rish",
    userRolePatient: "Bemor / Nuroniy",
    userRoleCaregiver: "Oila a'zosi / Vasiy",
    userRoleDoctor: "Shifokor / Mutaxassis",
    nav: {
      landing: "Bosh sahifa",
      dashboard: "Asosiy panel",
      finder: "Tibbiyot maskanlari",
      medications: "Dori tushuntirgich",
      companion: "AI Hamroh",
      organizer: "Mening salomatligim",
      caregiver: "Oila va Vasiy",
      settings: "Profil va Sozlamalar"
    },
    auth: {
      tabLogin: "Tizimga kirish",
      tabRegister: "Yangi hisob ochish",
      tabGoogle: "Google orqali",
      fullNameLabel: "To'liq ism-familiyangiz",
      fullNamePlaceholder: "Masalan: Otabek Karimov",
      emailLabel: "Elektron pochta (Email)",
      emailPlaceholder: "pochta@example.uz",
      passwordLabel: "Maxfiy parol",
      passwordPlaceholder: "Kamida 6 ta belgi kiriting",
      forgotPasswordLink: "Parolni unutdingizmi? Qayta tiklash",
      roleLabel: "Platformadagi maqomingiz",
      ageLabel: "Yoshingiz / Tug'ilgan yilingiz",
      agePlaceholder: "Masalan: 70",
      submitLogin: "Hisobga kirish",
      submitRegister: "Ro'yxatdan o'tish va saqlash",
      googleQuickSignIn: "Google hisobi bilan tezkor kirish",
      googleDesc: "Parolsiz, bir marta bosish orqali tez va qulay kirish tizimi",
      existingUserHint: "Allaqachon hisobingiz bormi? Kirish bo'limiga o'ting.",
      newUserHint: "Hisobingiz yo'qmi? Bir necha soniyada yangi profil oching.",
      loginSuccess: "Tizimga muvaffaqiyatli kirdingiz!",
      registerSuccess: "Yangi hisob ochildi va ma'lumotlar saqlandi!",
      invalidCredentials: "Email yoki parol noto'g'ri. Qaytadan tekshiring.",
      emailTaken: "Ushbu elektron pochta orqali allaqachon hisob mavjud!",
      signedOut: "Hisobdan xavfsiz chiqildi. Barcha ma'lumotlaringiz saqlanib qoldi.",
      dataSavedLocally: "Barcha tibbiy ma'lumotlaringiz qurilma xotirasida xavfsiz saqlanadi",
      restoreTitle: "Hisobga kirishni tiklash",
      restoreDesc: "Ro'yxatdan o'tgan emailingizni kiriting va yangi parol o'rnating",
      restoreSubmit: "Parolni yangilash va kirish",
      restoreSuccess: "Parol muvaffaqiyatli yangilandi va tizimga kirildi!",
      restoreEmailNotFound: "Bunday elektron pochta manzili ro'yxatda topilmadi."
    },
    landing: {
      heroTitle: "Kattalar uchun sodda, ishonchli va xavfsiz tibbiy hamroh",
      heroSubtitle: "ElderCare — Toshkentdagi shifoxonalar va 24/7 dorixonalarni tez topish, dori yo'riqnomalarini oddiy tilda tushunish, dori ichish vaqtlarini unutmaslik va oila a'zolari bilan xavfsiz bog'lanish imkoniyatidir.",
      ctaPrimary: "Asosiy panelga o'tish",
      ctaRegister: "Bepul hisob ochish",
      feature1Title: "Katta shrift va yuqori kontrast",
      feature1Desc: "Ko'rish qobiliyatiga moslashuvchi 3 bosqichli shrift va yuqori kontrastli OLED qora/sariq rejimi.",
      feature2Title: "AI dori yo'riqnomalari tahlili",
      feature2Desc: "Retsept va dori qutilarini aniq ajratib, xavflar va qabul qilish qoidalarini xalq tilida tushuntiradi.",
      feature3Title: "Ovozli boshqaruv va o'qish",
      feature3Desc: "Yozish shart emas: ovoz bilan savol bering va javoblarni ona tilingizda eshiting.",
      feature4Title: "Shaxsiy ma'lumotlar daxlsizligi",
      feature4Desc: "Har bir foydalanuvchining dorilari, eslatmalari va tibbiy daftari alohida himoyalangan holda saqlanadi."
    },
    dashboard: {
      welcome: "Assalomu alaykum",
      subGreeting: "Bugungi rejalashtirilgan dorilaringiz va salomatlik holatingiz quyida keltirilgan.",
      adherenceTitle: "Bugungi dori ichish holati",
      adherenceSub: "Rejalashtirilgan dozalarning qabul qilinish ko'rsatkichi",
      allTaken: "Barcha dorilar o'z vaqtida ichildi!",
      takeAction: "Qabul qildim",
      takenBadge: "✓ Qabul qilindi",
      quickActions: "Tezkor amallar",
      upcomingTitle: "Yaqinlashayotgan shifokor ko'riklari",
      recentFacilities: "Yaqin atrofdagi tibbiyot maskanlari",
      noMedsToday: "Bugun uchun kiritilgan dori eslatmalari mavjud emas.",
      openFinderBtn: "Barcha maskanlarni ko'rish",
      openOrganizerBtn: "Salomatlik daftariga o'tish"
    },
    finder: {
      title: "Toshkent shahridagi tibbiyot maskanlari va dorixonalar",
      subtitle: "Haqiqiy shifoxonalar, poliklinikalar, 24/7 dorixonalar va mutaxassislar ro'yxati",
      searchPlaceholder: "Muassasa nomi, tuman yoki xizmat turi (masalan: EKG, kardiologiya, 24/7)...",
      all: "Barchasi",
      hospitals: "Shifoxonalar",
      clinics: "Oilaviy poliklinikalar",
      pharmacies: "24/7 Dorixonalar",
      specialists: "Ixtisoslashgan markazlar",
      mapTitle: "Toshkent tumanlari interaktiv xaritasi",
      call: "Qo'ng'iroq qilish",
      directions: "Yo'nalishni ko'rish",
      openHours: "Ish vaqti:",
      address: "Manzil:",
      phone: "Telefon:",
      services: "Xizmatlar:",
      directionsModalTitle: "Marshrut va yo'nalish ma'lumoti",
      routeEstimatedTime: "Taxminiy yetib borish vaqti:",
      publicTransport: "Tavsiya etilgan jamoat transporti:"
    },
    medications: {
      title: "AI Dori yo'riqnomasi va retsept tushuntirgich",
      subtitle: "Dori qutisi, yo'riqnoma yoki retsept rasmini tahlil qiling va 8 qismli xavfsiz izoh oling.",
      criticalSafety: "QAT'IY TIBBIY XAVFSIZLIK: ElderCare hech qachon o'zboshimchalik bilan doza belgilamaydi. Noaniq yoki o'qib bo'lmaydigan retseptlar bo'yicha dori ichish qat'iyan man etiladi!",
      sampleSelector: "Tayyor klinik namunalar bilan sinash:",
      customUpload: "Rasm yuklash yoki matn kiritish",
      customUploadPrompt: "Retsept matnini shu yerga yozing yoki nusxa ko'chirib qo'ying:",
      analyzeCustomBtn: "Kiritilgan matnni tahlil qilish",
      ocrConfidence: "OCR o'qish ishonchliligi:",
      s1: "1. Dori vositasining rasmiy nomi",
      s2: "2. Hujjatdan ajratib olingan asl matn (OCR)",
      s3: "3. Dori nima maqsadda qo'llaniladi (AI sodda tushuntirishi)",
      s4: "4. Manbada ko'rsatilgan aniq qabul qilish qoidasi",
      s5: "5. Muhim ogohlantirishlar va qarshi ko'rsatmalar",
      s6: "6. Saqlash sharoitlari",
      s7: "7. Yetishmayotgan yoki noaniq ma'lumotlar",
      s8: "8. Shifokor yoki farmatsevt bilan maslahatlashish kerak bo'lgan savollar",
      saveToOrganizer: "Mening dori jadvalimga qo'shish",
      blockedSaving: "Saqlash to'xtatildi: Noaniq retsept! Shifokorga ko'rsating",
      modalTitle: "Tasdiqlangan dorini jadvalga saqlash",
      medName: "Dori nomi",
      medDosage: "Qabul qilish ko'rsatmasi",
      medTime: "Eslatma vaqti",
      medSlot: "Kun vaqti (ertalab/tushlik/kechqurun)",
      doctorConfirmCheckbox: "Ushbu dori shifokorim tomonidan tasdiqlanganini kafolatlayman.",
      slotMorning: "Ertalab",
      slotAfternoon: "Tushlikda",
      slotEvening: "Kechqurun",
      savedSuccess: "Dori muvaffaqiyatli saqlandi!"
    },
    companion: {
      title: "AI Tibbiy Suhbatdosh Hamroh",
      subtitle: "Tibbiy savollarga tushunarli javoblar, shifokor qabuliga tayyorgarlik va ko'rsatmalar",
      welcomeMsg: "Assalomu alaykum! Men sizning tibbiy yordamchingizman. Menga dori qabul qilish qoidalari, tibbiy atamalar yoki shifokor qabuliga savollar tayyorlash haqida yozishingiz yoki gapirishingiz mumkin.",
      micStart: "Ovoz bilan aytish",
      micListening: "Tinglanmoqda... Marhamat, gapiring",
      send: "Yuborish",
      clear: "Suhbatni tozalash",
      emergencyAlert: "DIQQAT: Siz aytgan belgilar (ko'krak og'rig'i, nafas qisishi) shoshilinch tez tibbiy yordamni talab qiladi. Darhol 103 ga qo'ng'iroq qiling!",
      prompts: [
        "Arterial gipertoniya nima degani?",
        "Kardiolog shifokor qabuliga qanday savollar tayyorlay?",
        "Dorini ovqatdan keyin ichish qoidasi nimani anglatadi?",
        "Yaqin atrofdagi 24 soat ochiq dorixonani qanday topsa bo'ladi?",
        "Ko'krak sohamda kuchli og'riq va qisilish bor"
      ]
    },
    organizer: {
      title: "Mening Salomatlik Kundaligim",
      subtitle: "Tasdiqlangan dorilar, shifokor qabullari va shaxsiy tibbiy qaydlar",
      tabMeds: "Mening dorilarim",
      tabAppts: "Shifokor ko'riklari",
      tabNotes: "Tibbiy qaydlar",
      addNewMed: "+ Yangi dori kiritish",
      addNewAppt: "+ Ko'rik belgilash",
      addNewNote: "+ Yangi qayd",
      noMeds: "Hozircha saqlangan dorilar mavjud emas.",
      noAppts: "Rejalashtirilgan ko'riklar yo'q.",
      noNotes: "Shaxsiy qaydlar mavjud emas.",
      confirmDelete: "O'chirishni tasdiqlaysizmi?"
    },
    caregiver: {
      title: "Oila a'zolari va Vasiy Ruxsatnomasi",
      subtitle: "Farzandlaringiz yoki vasiyingizga dorilarni nazorat qilish imkoniyatini xavfsiz taqdim eting.",
      assignedCaregiver: "Biriktirilgan vasiy:",
      permViewMeds: "Dori jadvali va ichilganligini ko'rish ruxsati",
      permManageReminders: "Dori eslatmalari vaqtini o'zgartirish ruxsati",
      permViewAppts: "Shifokor qabullari manzilini ko'rish",
      permEmergencyNotify: "Dori ichilmaganda yoki shoshilinch holatda xabar olish",
      revokeAll: "Barcha ruxsatlarni bekor qilish",
      restoreAll: "Ruxsatlarni to'liq yoqish",
      auditTitle: "Xavfsizlik va Ruxsatlar tarixi (Audit jurnali)",
      simulatorTitle: "Vasiy interfeysi simulyatori",
      simNotice: "Vasiyingiz o'z telefonida aynan quyidagi ma'lumotlarni ko'radi:"
    },
    settings: {
      title: "Foydalanuvchi Profili va Tizim Sozlamalari",
      subtitle: "Shaxsiy ma'lumotlar, interfeys tili, shrift o'lchami va xavfsizlik sozlamalari",
      accountInfo: "Faol foydalanuvchi ma'lumotlari",
      name: "Ism-familiya:",
      email: "Elektron pochta:",
      role: "Maqom:",
      registeredDate: "Ro'yxatdan o'tgan sana:",
      changePassword: "Parolni yangilash",
      newPassPlaceholder: "Yangi parolni kiriting",
      updatePassBtn: "Parolni saqlash",
      passUpdatedSuccess: "Parol muvaffaqiyatli yangilandi!",
      exportData: "Mening ma'lumotlarimni yuklab olish (JSON)",
      resetProfile: "Barcha ma'lumotlarni tozalash",
      resetConfirm: "Diqqat: Profilingizdagi barcha dorilar va qaydlar o'chib ketadi. Rozimisiz?"
    }
  },

  ru: {
    appName: "ElderCare",
    tagline: "Цифровая платформа доступного здравоохранения для пожилых людей",
    platformBadge: "ОФИЦИАЛЬНАЯ МЕДИЦИНСКАЯ ПЛАТФОРМА",
    emergencyBtn: "103 SOS / Скорая",
    fontSizeLabel: "Размер текста",
    contrastLabel: "Высокий контраст",
    ttsLabel: "Голос",
    signInBtn: "Войти / Регистрация",
    signOutBtn: "Выйти",
    listenBtn: "Озвучить текст",
    stopBtn: "Остановить",
    closeBtn: "Закрыть",
    cancelBtn: "Отмена",
    saveBtn: "Сохранить",
    deleteBtn: "Удалить",
    viewBtn: "Просмотр",
    userRolePatient: "Пациент / Пенсионер",
    userRoleCaregiver: "Член семьи / Опекун",
    userRoleDoctor: "Врач / Специалист",
    nav: {
      landing: "Главная",
      dashboard: "Кабинет",
      finder: "Медучреждения",
      medications: "Гид по лекарствам",
      companion: "ИИ-Компаньон",
      organizer: "Мое здоровье",
      caregiver: "Семья и опекун",
      settings: "Профиль и настройки"
    },
    auth: {
      tabLogin: "Вход в систему",
      tabRegister: "Создать аккаунт",
      tabGoogle: "Через Google",
      fullNameLabel: "Ваше полное имя",
      fullNamePlaceholder: "Например: Отабек Каримов",
      emailLabel: "Электронная почта (Email)",
      emailPlaceholder: "user@example.uz",
      passwordLabel: "Пароль",
      passwordPlaceholder: "Не менее 6 символов",
      forgotPasswordLink: "Забыли пароль? Восстановить доступ",
      roleLabel: "Ваша роль в платформе",
      ageLabel: "Возраст / Год рождения",
      agePlaceholder: "Например: 70",
      submitLogin: "Войти в кабинет",
      submitRegister: "Создать и сохранить",
      googleQuickSignIn: "Быстрый вход через профиль Google",
      googleDesc: "Удобный и безопасный вход без необходимости помнить пароль",
      existingUserHint: "Уже есть аккаунт? Перейдите ко входу.",
      newUserHint: "Еще нет аккаунта? Зарегистрируйтесь за минуту.",
      loginSuccess: "С возвращением в систему!",
      registerSuccess: "Аккаунт успешно создан и сохранен в памяти устройства!",
      invalidCredentials: "Неверный email или пароль. Пожалуйста, проверьте данные.",
      emailTaken: "Пользователь с таким email уже зарегистрирован!",
      signedOut: "Вы вышли из системы. Все ваши записи надежно сохранены.",
      dataSavedLocally: "Ваши личные медицинские данные надежно защищены в памяти устройства",
      restoreTitle: "Восстановление доступа к аккаунту",
      restoreDesc: "Введите ваш зарегистрированный email и задайте новый пароль",
      restoreSubmit: "Обновить пароль и войти",
      restoreSuccess: "Пароль успешно обновлен! Вход выполнен.",
      restoreEmailNotFound: "Пользователь с таким email не найден в базе данных."
    },
    landing: {
      heroTitle: "Простая, надежная и безопасная медицинская помощь для старшего поколения",
      heroSubtitle: "ElderCare помогает легко находить больницы и аптеки 24/7 в Ташкенте, понимать сложные рецепты без риска для здоровья, вовремя принимать таблетки и безопасно делиться графиком с близкими.",
      ctaPrimary: "Перейти в кабинет",
      ctaRegister: "Зарегистрироваться бесплатно",
      feature1Title: "Крупный шрифт и высокая контрастность",
      feature1Desc: "Адаптивный 3-уровневый масштаб текста и OLED-режим высокой видимости (#000000 / #FACC15).",
      feature2Title: "ИИ-анализ рецептов и упаковок",
      feature2Desc: "Точный разбор назначений: ИИ предупреждает о рисках и категорически блокирует неразборчивые записи.",
      feature3Title: "Голосовой ввод и озвучивание",
      feature3Desc: "Не нужно печатать: задавайте вопросы голосом и слушайте ответы на родном языке.",
      feature4Title: "Изолированное хранение данных",
      feature4Desc: "Каждый зарегистрированный аккаунт получает свое защищенное хранилище лекарств и визитов."
    },
    dashboard: {
      welcome: "Здравствуйте",
      subGreeting: "Ниже приведены ваши подтвержденные врачом лекарства и показатели здоровья на сегодня.",
      adherenceTitle: "Прием лекарств сегодня",
      adherenceSub: "Прогресс выполнения суточного плана",
      allTaken: "Все запланированные препараты приняты вовремя!",
      takeAction: "Принять",
      takenBadge: "✓ Принято",
      quickActions: "Быстрый доступ",
      upcomingTitle: "Предстоящие визиты к врачу",
      recentFacilities: "Ближайшие медицинские учреждения",
      noMedsToday: "На сегодня напоминаний о приеме лекарств нет.",
      openFinderBtn: "Открыть каталог учреждений",
      openOrganizerBtn: "Перейти в органайзер"
    },
    finder: {
      title: "Медицинские учреждения и аптеки Ташкента",
      subtitle: "Проверенные больницы, поликлиники, круглосуточные аптеки и врачи-специалисты",
      searchPlaceholder: "Поиск по названию, району или услуге (ЭКГ, кардиология, 24/7)...",
      all: "Все",
      hospitals: "Больницы",
      clinics: "Семейные поликлиники",
      pharmacies: "Аптеки 24/7",
      specialists: "Специализированные центры",
      mapTitle: "Интерактивная карта районов Ташкента",
      call: "Позвонить",
      directions: "Маршрут",
      openHours: "Часы работы:",
      address: "Адрес:",
      phone: "Телефон:",
      services: "Услуги:",
      directionsModalTitle: "Информация о маршруте и проезде",
      routeEstimatedTime: "Примерное время в пути:",
      publicTransport: "Рекомендуемый транспорт:"
    },
    medications: {
      title: "ИИ-Гид по инструкциям и рецептам",
      subtitle: "Анализируйте фото упаковки или текст рецепта и получайте структурированный разбор из 8 пунктов.",
      criticalSafety: "СТРОГАЯ МЕДИЦИНСКАЯ БЕЗОПАСНОСТЬ: ElderCare никогда не придумывает дозировки. Прием лекарств по неразборчивым записям строго запрещен!",
      sampleSelector: "Проверить на готовых клинических примерах:",
      customUpload: "Загрузить фото или ввести текст",
      customUploadPrompt: "Введите или вставьте текст назначения сюда:",
      analyzeCustomBtn: "Анализировать введенный текст",
      ocrConfidence: "Точность распознавания OCR:",
      s1: "1. Официальное название препарата",
      s2: "2. Дословный текст из документа (OCR)",
      s3: "3. Для чего применяется (простое объяснение)",
      s4: "4. Точные правила приема из источника",
      s5: "5. Особые предупреждения и противопоказания",
      s6: "6. Условия хранения",
      s7: "7. Недостающая или неясная информация",
      s8: "8. Вопросы для уточнения у лечащего врача",
      saveToOrganizer: "Добавить в мой график лекарств",
      blockedSaving: "Сохранение заблокировано: Неразборчивый рецепт! Проконсультируйтесь с врачом",
      modalTitle: "Сохранение подтвержденного препарата",
      medName: "Название лекарства",
      medDosage: "Инструкция по приему",
      medTime: "Время напоминания",
      medSlot: "Время суток",
      doctorConfirmCheckbox: "Я подтверждаю, что это назначение заверено моим врачом.",
      slotMorning: "Утро",
      slotAfternoon: "День",
      slotEvening: "Вечер",
      savedSuccess: "Препарат успешно сохранен в вашем органайзере!"
    },
    companion: {
      title: "ИИ Медицинский Собеседник",
      subtitle: "Ответы на медицинские вопросы, подготовка к приему врача и навигация",
      welcomeMsg: "Здравствуйте! Я ваш медицинский помощник. Вы можете спросить меня о правилах приема лекарств, значении анализов или подготовить вопросы к терапевту.",
      micStart: "Спросить голосом",
      micListening: "Слушаю... Говорите",
      send: "Отправить",
      clear: "Очистить чат",
      emergencyAlert: "ВНИМАНИЕ: Описанные симптомы (острая боль в груди, удушье) требуют экстренной помощи. Немедленно наберите 103!",
      prompts: [
        "Что такое артериальная гипертония?",
        "Какие вопросы задать кардиологу на консультации?",
        "Что значит принимать таблетку строго после еды?",
        "Где найти круглосуточную аптеку в Ташкенте?",
        "У меня сильное давление и жжение в груди"
      ]
    },
    organizer: {
      title: "Мой Дневник Здоровья",
      subtitle: "Подтвержденные препараты, приемы врачей и личные заметки",
      tabMeds: "Мои лекарства",
      tabAppts: "Визиты к врачу",
      tabNotes: "Медицинские заметки",
      addNewMed: "+ Добавить лекарство",
      addNewAppt: "+ Запланировать визит",
      addNewNote: "+ Новая запись",
      noMeds: "Список сохраненных лекарств пуст.",
      noAppts: "Запланированных визитов к врачу нет.",
      noNotes: "Заметок пока нет.",
      confirmDelete: "Вы уверены, что хотите удалить эту запись?"
    },
    caregiver: {
      title: "Связь с семьей и Опекуном",
      subtitle: "Безопасный доступ для родственников для контроля приема медикаментов.",
      assignedCaregiver: "Назначенный опекун:",
      permViewMeds: "Разрешить просмотр графика приема лекарств",
      permManageReminders: "Разрешить настройку времени напоминаний",
      permViewAppts: "Разрешить просмотр расписания визитов к врачу",
      permEmergencyNotify: "Оповещать опекуна при пропуске приема таблеток",
      revokeAll: "Отозвать все разрешения",
      restoreAll: "Включить все разрешения",
      auditTitle: "Журнал аудита доступа и согласий",
      simulatorTitle: "Симулятор интерфейса опекуна",
      simNotice: "Так выглядит экран мобильного телефона доверенного опекуна:"
    },
    settings: {
      title: "Профиль Пользователя и Настройки",
      subtitle: "Личные данные, язык приложения, размер шрифта и безопасность",
      accountInfo: "Информация об учетной записи",
      name: "Имя:",
      email: "Электронная почта:",
      role: "Статус:",
      registeredDate: "Дата регистрации:",
      changePassword: "Смена пароля",
      newPassPlaceholder: "Введите новый пароль",
      updatePassBtn: "Обновить пароль",
      passUpdatedSuccess: "Пароль успешно обновлен!",
      exportData: "Скачать мои медицинские данные (JSON)",
      resetProfile: "Очистить все данные профиля",
      resetConfirm: "Внимание: Все ваши сохраненные препараты и записи будут удалены. Продолжить?"
    }
  },

  en: {
    appName: "ElderCare",
    tagline: "Digital Healthcare Accessibility Platform for Older Adults",
    platformBadge: "OFFICIAL HEALTHCARE PLATFORM",
    emergencyBtn: "103 SOS / Emergency",
    fontSizeLabel: "Text Size",
    contrastLabel: "High Contrast",
    ttsLabel: "Voice",
    signInBtn: "Sign In / Register",
    signOutBtn: "Sign Out",
    listenBtn: "Read Aloud",
    stopBtn: "Stop",
    closeBtn: "Close",
    cancelBtn: "Cancel",
    saveBtn: "Save",
    deleteBtn: "Delete",
    viewBtn: "View",
    userRolePatient: "Patient / Senior",
    userRoleCaregiver: "Family Member / Caregiver",
    userRoleDoctor: "Physician / Specialist",
    nav: {
      landing: "Home",
      dashboard: "Dashboard",
      finder: "Facilities",
      medications: "Med Explainer",
      companion: "AI Companion",
      organizer: "My Healthcare",
      caregiver: "Family & Caregiver",
      settings: "Profile & Settings"
    },
    auth: {
      tabLogin: "Sign In",
      tabRegister: "Create Account",
      tabGoogle: "With Google",
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "e.g., Otabek Karimov",
      emailLabel: "Email Address",
      emailPlaceholder: "name@example.com",
      passwordLabel: "Password",
      passwordPlaceholder: "Minimum 6 characters",
      forgotPasswordLink: "Forgot password? Restore access",
      roleLabel: "Your Role on the Platform",
      ageLabel: "Age / Birth Year",
      agePlaceholder: "e.g., 70",
      submitLogin: "Sign In",
      submitRegister: "Create & Save Account",
      googleQuickSignIn: "Quick Sign In with Google Profile",
      googleDesc: "Password-free, seamless one-tap authentication for seniors",
      existingUserHint: "Already registered? Switch to Sign In.",
      newUserHint: "Don't have an account yet? Register in seconds.",
      loginSuccess: "Welcome back!",
      registerSuccess: "Account successfully created and saved locally!",
      invalidCredentials: "Invalid email or password. Please verify your details.",
      emailTaken: "An account with this email address already exists!",
      signedOut: "You have safely signed out. All data remains securely stored.",
      dataSavedLocally: "Your medical data is securely stored and isolated in device memory",
      restoreTitle: "Restore Account Access",
      restoreDesc: "Enter your registered email address and create a new password",
      restoreSubmit: "Update Password & Sign In",
      restoreSuccess: "Password updated successfully! Signed in.",
      restoreEmailNotFound: "No registered account found with that email address."
    },
    landing: {
      heroTitle: "Simple, calm, and accessible healthcare assistance for older adults",
      heroSubtitle: "ElderCare makes healthcare navigation intuitive: find hospitals and 24/7 pharmacies across Tashkent, decode medication instructions without risk, track daily doses, and securely share schedules with family.",
      ctaPrimary: "Open Dashboard",
      ctaRegister: "Register Free Account",
      feature1Title: "Large Typography & Contrast",
      feature1Desc: "3-tier scalable text and true OLED high-contrast mode (#000000 / #FACC15) designed for reduced vision.",
      feature2Title: "AI Prescription Explainer",
      feature2Desc: "Translates complex medication leaflets into clear plain language while strictly refusing to guess illegible dosages.",
      feature3Title: "Voice Input & Read Aloud",
      feature3Desc: "No typing required: ask questions using your microphone and listen to instructions read out loud in your language.",
      feature4Title: "Isolated User Workspaces",
      feature4Desc: "Every registered user account keeps its own private medication lists, appointments, and caregiver settings."
    },
    dashboard: {
      welcome: "Welcome",
      subGreeting: "Here is your personalized medical schedule and health status for today.",
      adherenceTitle: "Today's Medication Adherence",
      adherenceSub: "Progress of confirmed scheduled doses",
      allTaken: "All scheduled medications have been taken on time!",
      takeAction: "Take Dose",
      takenBadge: "✓ Taken",
      quickActions: "Quick Actions",
      upcomingTitle: "Upcoming Doctor Appointments",
      recentFacilities: "Nearby Healthcare Facilities",
      noMedsToday: "No scheduled medications recorded for today.",
      openFinderBtn: "View All Facilities",
      openOrganizerBtn: "Go to Healthcare Diary"
    },
    finder: {
      title: "Healthcare Facilities & 24/7 Pharmacies in Tashkent",
      subtitle: "Verified hospitals, polyclinics, around-the-clock pharmacies, and medical specialists",
      searchPlaceholder: "Search by clinic name, district, or medical service (e.g. ECG, Cardiology, 24/7)...",
      all: "All",
      hospitals: "Hospitals",
      clinics: "Family Polyclinics",
      pharmacies: "24/7 Pharmacies",
      specialists: "Specialized Centers",
      mapTitle: "Tashkent District Interactive Map",
      call: "Call Facility",
      directions: "Directions",
      openHours: "Hours:",
      address: "Address:",
      phone: "Phone:",
      services: "Services:",
      directionsModalTitle: "Directions and Transit Details",
      routeEstimatedTime: "Estimated travel time:",
      publicTransport: "Recommended transit:"
    },
    medications: {
      title: "AI Medication & Prescription Explainer",
      subtitle: "Analyze medication leaflets or doctor prescriptions and receive a structured 8-part clinical breakdown.",
      criticalSafety: "STRICT MEDICAL SAFETY: ElderCare never invents dosages or changes prescriptions. Taking medication based on illegible prescriptions is strictly prohibited!",
      sampleSelector: "Test with clinical preset cases:",
      customUpload: "Upload photo or paste text",
      customUploadPrompt: "Type or paste your prescription text here:",
      analyzeCustomBtn: "Analyze Custom Text",
      ocrConfidence: "OCR Extraction Confidence:",
      s1: "1. Official Medication Name",
      s2: "2. Verbatim Source Text from Document (OCR)",
      s3: "3. What the Medication is Used For (Simplified Explanation)",
      s4: "4. Exact Instructions from Supplied Source",
      s5: "5. Crucial Warnings & Contraindications",
      s6: "6. Storage Requirements",
      s7: "7. Missing or Ambiguous Information",
      s8: "8. Questions to Ask Your Prescribing Doctor or Pharmacist",
      saveToOrganizer: "Save to My Confirmed Medications",
      blockedSaving: "Saving Blocked: Ambiguous Prescription! Please consult your doctor",
      modalTitle: "Save Confirmed Medication to Schedule",
      medName: "Medication Name",
      medDosage: "Confirmed Instructions",
      medTime: "Reminder Time",
      medSlot: "Time of Day",
      doctorConfirmCheckbox: "I confirm these instructions were verified by my doctor or official packaging.",
      slotMorning: "Morning",
      slotAfternoon: "Afternoon",
      slotEvening: "Evening",
      savedSuccess: "Medication successfully saved to your daily schedule!"
    },
    companion: {
      title: "AI Healthcare Companion",
      subtitle: "Clear answers to medical questions, doctor visit preparation, and navigation guidance",
      welcomeMsg: "Hello! I am your personal healthcare companion. Feel free to type or speak your questions regarding medication instructions, medical terms, or preparing for your doctor's visit.",
      micStart: "Ask with Voice",
      micListening: "Listening... Please speak now",
      send: "Send",
      clear: "Clear Chat",
      emergencyAlert: "WARNING: The symptoms described (severe chest pain, shortness of breath) indicate a medical emergency. Please dial 103 immediately!",
      prompts: [
        "What does arterial hypertension mean?",
        "What questions should I ask my cardiologist?",
        "What does taking medicine after meals mean?",
        "How do I find an open 24/7 pharmacy in Tashkent?",
        "I feel sharp chest pressure and trouble breathing"
      ]
    },
    organizer: {
      title: "My Healthcare Organizer",
      subtitle: "Confirmed medications, doctor visits, and personal health logs",
      tabMeds: "My Medications",
      tabAppts: "Doctor Appointments",
      tabNotes: "Medical Notes",
      addNewMed: "+ Add Medication",
      addNewAppt: "+ Schedule Visit",
      addNewNote: "+ Add Health Note",
      noMeds: "No medications currently recorded.",
      noAppts: "No upcoming clinic appointments.",
      noNotes: "No personal health notes recorded.",
      confirmDelete: "Are you sure you want to remove this record?"
    },
    caregiver: {
      title: "Family & Caregiver Connection",
      subtitle: "Securely share your medication adherence and appointments with trusted family members.",
      assignedCaregiver: "Assigned Caregiver:",
      permViewMeds: "Allow viewing daily medication schedule and adherence",
      permManageReminders: "Allow adjusting reminder times",
      permViewAppts: "Allow viewing upcoming clinic appointments and addresses",
      permEmergencyNotify: "Send alert if a scheduled dose is missed",
      revokeAll: "Revoke All Permissions",
      restoreAll: "Grant All Permissions",
      auditTitle: "Consent & Privacy Audit Log",
      simulatorTitle: "Caregiver Portal Simulator",
      simNotice: "This is what your authorized caregiver sees on their mobile screen:"
    },
    settings: {
      title: "User Profile & Account Settings",
      subtitle: "Personal information, interface language, font scaling, and privacy controls",
      accountInfo: "Active Account Details",
      name: "Full Name:",
      email: "Email Address:",
      role: "Platform Role:",
      registeredDate: "Member Since:",
      changePassword: "Change Password",
      newPassPlaceholder: "Enter new password",
      updatePassBtn: "Update Password",
      passUpdatedSuccess: "Password updated successfully!",
      exportData: "Download My Health Data (JSON)",
      resetProfile: "Reset All Account Data",
      resetConfirm: "Warning: All your saved medications and notes will be permanently erased. Proceed?"
    }
  }
};

// ============================================================================
// 2. TASHKENT HEALTHCARE FACILITIES DATA (100% Fully Localized)
// ============================================================================
const TASHKENT_FACILITIES = [
  {
    id: "fac-1",
    category: "hospitals",
    name: {
      uz: "Toshkent Kardiologiya va Geriatriya Markazi",
      ru: "Ташкентский центр кардиологии и гериатрии",
      en: "Tashkent Cardiology and Geriatrics Hospital"
    },
    district: {
      uz: "Yunusobod tumani",
      ru: "Юнусабадский район",
      en: "Yunusabad District"
    },
    address: {
      uz: "Amir Temur shoh ko'chasi, 114-uy",
      ru: "пр. Амира Темура, 114",
      en: "114 Amir Temur Avenue"
    },
    phone: "+998 71 200-01-01",
    hours: {
      uz: "24/7 (Kechayu kunduz)",
      ru: "24/7 (Круглосуточно)",
      en: "24/7 (Always Open)"
    },
    services: {
      uz: ["Kardiologiya", "Geriatriya", "Reanimatsiya", "EKG va MRT"],
      ru: ["Кардиология", "Гериатрия", "Реанимация", "ЭКГ и МРТ"],
      en: ["Cardiology", "Geriatrics", "Emergency Care", "ECG & MRI"]
    },
    transitInfo: {
      uz: "Metroning 'Shahriston' bekati, 51- va 93-avtobuslar (15 daqiqa)",
      ru: "Станция метро «Шахристан», автобусы №51 и №93 (15 минут)",
      en: "Shahristan Metro Station, Bus lines 51 and 93 (15 mins)"
    },
    svgX: 430,
    svgY: 100
  },
  {
    id: "fac-2",
    category: "clinics",
    name: {
      uz: "Chilonzor 14-sonli Oilaviy Poliklinika",
      ru: "Семейная поликлиника №14 Чиланзара",
      en: "Chilonzor Family Polyclinic #14"
    },
    district: {
      uz: "Chilonzor tumani",
      ru: "Чиланзарский район",
      en: "Chilonzor District"
    },
    address: {
      uz: "Qatortol ko'chasi, 25-uy",
      ru: "ул. Катартал, 25",
      en: "25 Qatortol Street"
    },
    phone: "+998 71 200-14-14",
    hours: {
      uz: "08:00 – 20:00 (Dushanba–Shanba)",
      ru: "08:00 – 20:00 (Понедельник–Суббота)",
      en: "08:00 – 20:00 (Monday–Saturday)"
    },
    services: {
      uz: ["Terapevt", "Qon tahlili", "Endokrinolog", "Fizioterapiya"],
      ru: ["Терапевт", "Анализы крови", "Эндокринолог", "Физиотерапия"],
      en: ["General Practitioner", "Blood Lab", "Endocrinologist", "Physiotherapy"]
    },
    transitInfo: {
      uz: "Metroning 'Chilonzor' bekati, 84- va 131-avtobuslar (10 daqiqa)",
      ru: "Станция метро «Чиланзар», автобусы №84 и №131 (10 минут)",
      en: "Chilonzor Metro Station, Bus lines 84 and 131 (10 mins)"
    },
    svgX: 200,
    svgY: 280
  },
  {
    id: "fac-3",
    category: "pharmacies",
    name: {
      uz: "Nuroniy 24/7 Ijtimoiy Dorixonasi",
      ru: "Круглосуточная аптека «Нуроний 24/7»",
      en: "Nuroniy 24/7 Social Pharmacy"
    },
    district: {
      uz: "Chilonzor tumani",
      ru: "Чиланзарский район",
      en: "Chilonzor District"
    },
    address: {
      uz: "Chilonzor-9 mavzesi, Cho'ponota ko'chasi, 12-uy",
      ru: "Чиланзар-9, ул. Чопонота, 12",
      en: "12 Choponota Street, Chilonzor-9"
    },
    phone: "+998 71 200-24-07",
    hours: {
      uz: "24/7 (Kechayu kunduz)",
      ru: "24/7 (Круглосуточно)",
      en: "24/7 (Always Open)"
    },
    services: {
      uz: ["Retseptli dorilar", "Bepul qon bosimi o'lchash", "Yetkazib berish"],
      ru: ["Рецептурные лекарства", "Измерение давления", "Доставка"],
      en: ["Prescription Drugs", "Free BP Check", "Home Delivery"]
    },
    transitInfo: {
      uz: "Cho'ponota chorrahasi, 33- va 75-avtobuslar (5 daqiqa)",
      ru: "Перекресток Чопонота, автобусы №33 и №75 (5 минут)",
      en: "Choponota Intersection, Bus lines 33 and 75 (5 mins)"
    },
    svgX: 260,
    svgY: 240
  },
  {
    id: "fac-4",
    category: "specialists",
    name: {
      uz: "Mirzo Ulug'bek Ko'z va Endokrinologiya Markazi",
      ru: "Офтальмологический центр Мирзо-Улугбека",
      en: "Mirzo-Ulugbek Vision & Endocrine Center"
    },
    district: {
      uz: "Mirzo Ulug'bek tumani",
      ru: "Мирзо-Улугбекский район",
      en: "Mirzo-Ulugbek District"
    },
    address: {
      uz: "Mustaqillik shoh ko'chasi, 60-uy",
      ru: "пр. Мустакиллик, 60",
      en: "60 Mustaqillik Avenue"
    },
    phone: "+998 71 200-60-60",
    hours: {
      uz: "08:30 – 18:00 (Dushanba–Juma)",
      ru: "08:30 – 18:00 (Понедельник–Пятница)",
      en: "08:30 – 18:00 (Monday–Friday)"
    },
    services: {
      uz: ["Oftalmolog", "Katarakta nazorati", "Qandli diabet asoratlari"],
      ru: ["Офтальмолог", "Контроль катаракты", "Лечение диабета"],
      en: ["Ophthalmologist", "Cataract Care", "Diabetes Eye Care"]
    },
    transitInfo: {
      uz: "Metroning 'Pushkin' bekati, 18- va 58-avtobuslar (8 daqiqa)",
      ru: "Станция метро «Пушкин», автобусы №18 и №58 (8 минут)",
      en: "Pushkin Metro Station, Bus lines 18 and 58 (8 mins)"
    },
    svgX: 530,
    svgY: 170
  },
  {
    id: "fac-5",
    category: "pharmacies",
    name: {
      uz: "Yakkasaroy Markaziy 24/7 Dorixonasi",
      ru: "Центральная аптека Яккасарая 24/7",
      en: "Yakkasaray Central 24/7 Pharmacy"
    },
    district: {
      uz: "Yakkasaroy tumani",
      ru: "Яккасарайский район",
      en: "Yakkasaray District"
    },
    address: {
      uz: "Shota Rustaveli ko'chasi, 34-uy",
      ru: "ул. Шота Руставели, 34",
      en: "34 Shota Rustaveli Street"
    },
    phone: "+998 71 200-34-34",
    hours: {
      uz: "24/7 (Kechayu kunduz)",
      ru: "24/7 (Круглосуточно)",
      en: "24/7 (Always Open)"
    },
    services: {
      uz: ["Kardiologik preparatlar", "Tonometrlar", "Farmatsevt yordami"],
      ru: ["Кардиопрепараты", "Тонометры", "Консультация фармацевта"],
      en: ["Cardiac Medications", "BP Monitors", "Pharmacist Help"]
    },
    transitInfo: {
      uz: "Grand Mir mehmonxonasi bekati, 38- va 67-avtobuslar (7 daqiqa)",
      ru: "Остановка «Отель Гранд Мир», автобусы №38 и №67 (7 минут)",
      en: "Grand Mir Hotel Stop, Bus lines 38 and 67 (7 mins)"
    },
    svgX: 380,
    svgY: 260
  }
];

// ============================================================================
// 3. CLINICAL PRESETS (MODULE 2: AI MEDICATION EXPLAINER)
// ============================================================================
const CLINICAL_SAMPLES = {
  amlodipine: {
    id: "amlodipine",
    isAmbiguous: false,
    confidence: "99.1%",
    name: {
      uz: "Amlodipin 5 mg",
      ru: "Амлодипин 5 мг",
      en: "Amlodipine 5 mg"
    },
    ocrText: "Rp: Tab. Amlodipini 5 mg N30\nS: 1 tabletkadan ertalab suv bilan ichilsin.\nOgohlantirish: Shifokor ruxsatisiz to'xtatilmasin. Greypfrut sharbati bilan ichmang.\nSaqlash: 25°C gacha quruq joyda.",
    purpose: {
      uz: "Yuqori qon bosimini (gipertoniya) pasaytirish va yurak tomirlarini kengaytirib, yurakka yuklamani yengillashtirish uchun qo'llaniladi.",
      ru: "Применяется для снижения повышенного артериального давления и профилактики приступов стенокардии.",
      en: "Prescribed to lower high blood pressure and prevent chest pain by relaxing blood vessels."
    },
    exactInstructions: {
      uz: "Kuniga 1 mahal ertalab 1 dona tabletka bir stakan toza suv bilan ichiladi.",
      ru: "По 1 таблетке 1 раз в сутки утром, запивая стаканом воды.",
      en: "Take 1 tablet once daily in the morning with a glass of water."
    },
    warnings: {
      uz: "Greypfrut iste'mol qilmang. To'satdan to'xtatish qon bosimining keskin oshishiga olib kelishi mumkin.",
      ru: "Исключите грейпфруты. Резкая отмена может вызвать опасный скачок давления.",
      en: "Avoid grapefruit. Sudden discontinuation may cause a dangerous rebound blood pressure spike."
    },
    storage: {
      uz: "15°C – 25°C haroratda, quruq va bolalar qo'li yetmaydigan joyda saqlansin.",
      ru: "При температуре 15°C – 25°C, в сухом и недоступном для детей месте.",
      en: "Store at 15°C – 25°C in a dry place out of reach of children."
    },
    missing: {
      uz: "Davolash kursining umumiy davomiyligi ushbu varaqda ko'rsatilmagan.",
      ru: "Не указана общая продолжительность курса приема на данном бланке.",
      en: "Total duration of treatment is not specified on this leaflet."
    },
    questions: {
      uz: [
        "Ertalab qon bosimim me'yorda bo'lsa ham ichaveraymi?",
        "Oyoqlarimda shish sezilsa nima qilishim kerak?"
      ],
      ru: [
        "Нужно ли принимать таблетку, если утреннее давление в норме?",
        "Что делать при появлении отечности в щиколотках?"
      ],
      en: [
        "Should I still take it if my morning blood pressure is normal?",
        "What should I do if I notice ankle swelling?"
      ]
    },
    defaultTime: "08:30",
    defaultSlot: "morning"
  },
  metformin: {
    id: "metformin",
    isAmbiguous: false,
    confidence: "98.4%",
    name: {
      uz: "Metformin 500 mg",
      ru: "Метформин 500 мг",
      en: "Metformin 500 mg"
    },
    ocrText: "Rp: Metformini 500 mg\nS: 1 tabletkadan kuniga 2 mahal (ertalab va kechqurun) ovqat bilan.\nOch qoringa ichilmasin.\nSaqlash: 20°C xona haroratida.",
    purpose: {
      uz: "2-toifa qandli diabetda qondagi glyukoza (qand) miqdorini me'yorda saqlash uchun buyuriladi.",
      ru: "Применяется для контроля уровня глюкозы в крови при сахарном диабете 2-го типа.",
      en: "Used to manage and control high blood glucose levels in type 2 diabetes."
    },
    exactInstructions: {
      uz: "1 tabletkadan kuniga 2 mahal — ertalab va kechqurun ovqatlanish paytida yoki ovqatdan keyin.",
      ru: "По 1 таблетке 2 раза в день во время или сразу после еды.",
      en: "Take 1 tablet twice daily with or immediately after meals."
    },
    warnings: {
      uz: "Oshqozon bezovta bo'lmasligi uchun faqat to'q qoringa iching. Spirtli ichimliklar man etiladi.",
      ru: "Принимать строго во время еды. Употребление алкоголя категорически запрещено.",
      en: "Always take with food to minimize stomach upset. Avoid all alcohol."
    },
    storage: {
      uz: "20°C xona haroratida, yorug'likdan himoyalangan joyda.",
      ru: "При комнатной температуре 20°C в защищенном от света месте.",
      en: "At room temperature (20°C), protected from direct light."
    },
    missing: {
      uz: "Uyda qondagi qandni necha kunda bir tekshirish kerakligi belgilanmagan.",
      ru: "Не указана рекомендуемая частота домашнего замера сахара.",
      en: "Recommended frequency of home blood glucose testing is not specified."
    },
    questions: {
      uz: ["Ovqatlanishni o'tkazib yuborsam dorini qanday ichaman?"],
      ru: ["Что делать с приемом таблетки, если пропущен прием пищи?"],
      en: ["How should I adjust my dose if I miss or skip a meal?"]
    },
    defaultTime: "19:00",
    defaultSlot: "evening"
  },
  paracetamol: {
    id: "paracetamol",
    isAmbiguous: false,
    confidence: "99.5%",
    name: {
      uz: "Paratsetamol 500 mg",
      ru: "Парацетамол 500 мг",
      en: "Paracetamol 500 mg"
    },
    ocrText: "Rp: Paracetamoli 500 mg\nS: Tana harorati 38.5°C dan oshganda 1 tabletkadan ichilsin.\nKunlik doza 4 tabletkadan oshmasin.\nSaqlash: 25°C gacha quruq joyda.",
    purpose: {
      uz: "Isitma tushiruvchi va yengil/o'rtacha og'riqlarni qoldiruvchi vosita.",
      ru: "Жаропонижающее и обезболивающее средство при простуде и легкой боли.",
      en: "Used to reduce fever and relieve mild to moderate pain."
    },
    exactInstructions: {
      uz: "Zarurat bo'lganda 1 tabletkadan qabul qilinadi. Qabullar oralig'i kamida 4-6 soat bo'lishi shart.",
      ru: "При необходимости по 1 таблетке. Интервал между приемами не менее 4-6 часов.",
      en: "Take 1 tablet as needed. Allow at least 4 to 6 hours between doses."
    },
    warnings: {
      uz: "Kuniga 2 grammdan (4 tabletka) oshirmang! Jigarga og'ir yuklama tushishi mumkin.",
      ru: "Не превышайте 2 грамма (4 таблетки) в сутки во избежание нагрузки на печень.",
      en: "Do not exceed 2 grams (4 tablets) per day to avoid liver strain."
    },
    storage: {
      uz: "Quruq joyda, 25°C gacha bo'lgan haroratda.",
      ru: "В сухом месте при температуре до 25°C.",
      en: "In a dry place at temperatures up to 25°C."
    },
    missing: {
      uz: "Isitma necha kun tushmasa shifokorga borish kerakligi yozilmagan.",
      ru: "Не указан предельный срок приема без консультации врача.",
      en: "Maximum number of days for fever reduction without doctor visit is missing."
    },
    questions: {
      uz: ["Agar haroratim 3 kunda ham tushmasa nima qilishim kerak?"],
      ru: ["Что делать, если температура держится более трех дней?"],
      en: ["What steps should I take if fever persists for more than 3 days?"]
    },
    defaultTime: "13:00",
    defaultSlot: "afternoon"
  },
  ambiguous: {
    id: "ambiguous",
    isAmbiguous: true,
    confidence: "31.5% (NOANIQ / ILLEGIBLE)",
    name: {
      uz: "NOANIQ RETSEPT: Tab. Am...od... 5/50 mg?",
      ru: "НЕРАЗБОРЧИВЫЙ РЕЦЕПТ: Tab. Am...od... 5/50 мг?",
      en: "ILLEGIBLE PRESCRIPTION: Tab. Am...od... 5/50 mg?"
    },
    ocrText: "Rp: Tab. Am...od... [siyoh oqqan/чернила смазаны]\nDoza: 5...0 mg [o'qib bo'lmaydi/неразборчиво]\nQabul: 1 mahal ... [qirqilgan/оборвано]",
    purpose: {
      uz: "DIQQAT: Amlodipin (bosim uchun) va Amiodaron (yurak aritmiyasi uchun) nomlari o'xshash, ammo ta'siri mutlaqo boshqa dorilar! Doza 5 mg yoki 50 mg ekanligi noaniq!",
      ru: "ВНИМАНИЕ: Амлодипин и Амиодарон имеют схожее написание, но являются абсолютно разными препаратами! Дозировка 5 мг или 50 мг неразборчива!",
      en: "DANGER: Amlodipine and Amiodarone look similar in handwriting but have completely different cardiac effects! The strength (5 mg vs 50 mg) is illegible!"
    },
    exactInstructions: {
      uz: "BLOKLANGAN: Xavfsizlik qoidasiga ko'ra o'qib bo'lmaydigan retsept bo'yicha dori ichish man etiladi.",
      ru: "ЗАБЛОКИРОВАНО: Прием лекарства по неразборчивому назначению строго запрещен.",
      en: "BLOCKED: ElderCare strictly prohibits interpreting illegible handwriting."
    },
    warnings: {
      uz: "O'zboshimchalik bilan taxmin qilib dori xarid qilmang! Bu hayot uchun xavfli bo'lishi mumkin.",
      ru: "Ни в коем случае не покупайте лекарство наугад! Ошибка в дозировке может быть фатальной.",
      en: "Do not guess or assume medication dosages. A tenfold dosage error is life-threatening."
    },
    storage: {
      uz: "Noma'lum / Aniqlanmagan",
      ru: "Неизвестно / Не указано",
      en: "Unknown / Unspecified"
    },
    missing: {
      uz: "Dori nomi, doza va qabul qilish muddati to'liq noaniq.",
      ru: "Название, дозировка и срок приема полностью неразборчивы.",
      en: "Medication name, milligram strength, and duration are unreadable."
    },
    questions: {
      uz: ["Shifokoringizdan retseptni aniq bosma harflarda yozib berishini so'rang."],
      ru: ["Попросите лечащего врача выписать рецепт разборчивыми печатными буквами."],
      en: ["Ask your physician to clearly print the prescription in block letters."]
    },
    defaultTime: "",
    defaultSlot: "morning"
  }
};

// ============================================================================
// 4. STORAGE HELPERS: MULTI-ACCOUNT AUTH & USER DATA ISOLATION
// ============================================================================
const STORAGE_KEYS = {
  ACCOUNTS: 'eldercare_accounts_db',
  ACTIVE_SESSION: 'eldercare_active_session',
  USER_DATA_PREFIX: 'eldercare_userdata_'
};

const DEFAULT_INITIAL_ACCOUNTS = [
  {
    id: "user-patient-1",
    name: "Otabek Karimov",
    email: "otabek.karimov@gmail.com",
    password: "password123",
    role: "patient",
    age: "70",
    registeredDate: "2026-10-15",
    isGoogleAuth: true
  },
  {
    id: "user-caregiver-1",
    name: "Dilnoza Karimova",
    email: "dilnoza.caregiver@gmail.com",
    password: "password123",
    role: "caregiver",
    age: "42",
    registeredDate: "2026-10-18",
    isGoogleAuth: true
  },
  {
    id: "user-doctor-1",
    name: "Dr. Alisher Rahimov",
    email: "dr.rahimov@tashmi.uz",
    password: "password123",
    role: "doctor",
    age: "48",
    registeredDate: "2026-10-20",
    isGoogleAuth: true
  }
];

const createDefaultUserData = (userId) => ({
  medications: [
    {
      id: `med-${userId}-1`,
      name: "Amlodipin 5 mg",
      instructions: "1 tabletkadan ertalab suv bilan",
      reminderTime: "08:30",
      slot: "morning",
      acknowledgedToday: true
    },
    {
      id: `med-${userId}-2`,
      name: "Metformin 500 mg",
      instructions: "1 tabletkadan kechki ovqat paytida",
      reminderTime: "19:00",
      slot: "evening",
      acknowledgedToday: false
    }
  ],
  appointments: [
    {
      id: `appt-${userId}-1`,
      facility: "Chilonzor 14-sonli Oilaviy Poliklinika",
      doctor: "Kardiolog — Dr. Alisher Rahimov",
      date: "2026-12-05",
      time: "10:00"
    }
  ],
  notes: [
    {
      id: `note-${userId}-1`,
      date: "2026-11-28",
      text: "Ertalabki qon bosimim: 125/80. O'zimni yaxshi his qildim."
    }
  ],
  caregiverSettings: {
    assignedName: "Dilnoza Karimova",
    assignedPhone: "+998 90 123-45-67",
    assignedEmail: "dilnoza.caregiver@gmail.com",
    viewMeds: true,
    manageReminders: true,
    viewAppts: true,
    emergencyNotify: true
  },
  auditLogs: [
    {
      id: `aud-${userId}-1`,
      time: "08:30",
      text: "Amlodipin 5 mg qabul qilinganligi tasdiqlandi."
    },
    {
      id: `aud-${userId}-2`,
      time: "08:00",
      text: "Vasiy Dilnoza Karimovaga dori jadvalini ko'rish ruxsati berildi."
    }
  ]
});

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // 1. Accessibility State (Persisted)
  const [lang, setLang] = useState(() => localStorage.getItem('ec_lang') || 'uz');
  const [fontScale, setFontScale] = useState(() => localStorage.getItem('ec_font') || 'large');
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('ec_contrast') === 'true');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListeningMic, setIsListeningMic] = useState(false);

  // 2. Multi-Account Authentication State
  const [activeSession, setActiveSession] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [authTab, setAuthTab] = useState('login'); // 'login' | 'register' | 'google'
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState('patient');
  const [regAge, setRegAge] = useState('70');
  const [restoreEmail, setRestoreEmail] = useState('');
  const [restoreNewPass, setRestoreNewPass] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');

  // 3. User Data Workspace (Isolated per user account)
  const [userData, setUserData] = useState(null);

  // 4. Navigation & Modals
  const [activePage, setActivePage] = useState('landing');
  const [toastMessage, setToastMessage] = useState(null);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [directionsModalFac, setDirectionsModalFac] = useState(null);

  // 5. Module 1: Facility Finder State
  const [facilitySearch, setFacilitySearch] = useState('');
  const [facilityCategory, setFacilityCategory] = useState('all');
  const [selectedFacility, setSelectedFacility] = useState(TASHKENT_FACILITIES[0]);

  // 6. Module 2: AI Medication Explainer State
  const [activeSampleKey, setActiveSampleKey] = useState('amlodipine');
  const [showAddMedModal, setShowAddMedModal] = useState(false);
  const [customPrescriptionText, setCustomPrescriptionText] = useState('');
  const [modalMedName, setModalMedName] = useState('');
  const [modalMedInstructions, setModalMedInstructions] = useState('');
  const [modalMedTime, setModalMedTime] = useState('08:30');
  const [modalMedSlot, setModalMedSlot] = useState('morning');
  const [modalDoctorConfirmed, setModalDoctorConfirmed] = useState(false);

  // 7. Module 3: AI Companion Chat State
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [emergencyAlertTriggered, setEmergencyAlertTriggered] = useState(false);

  // 8. Module 4: Organizer Forms
  const [newMedNameInput, setNewMedNameInput] = useState('');
  const [newMedInstructionsInput, setNewMedInstructionsInput] = useState('');
  const [newMedTimeInput, setNewMedTimeInput] = useState('09:00');
  const [newMedSlotInput, setNewMedSlotInput] = useState('morning');
  const [newApptFacility, setNewApptFacility] = useState('');
  const [newApptDoctor, setNewApptDoctor] = useState('');
  const [newApptDate, setNewApptDate] = useState('2026-12-10');
  const [newApptTime, setNewApptTime] = useState('11:00');
  const [newNoteInput, setNewNoteInput] = useState('');

  // Localized dictionary reference
  const t = useMemo(() => I18N[lang] || I18N.uz, [lang]);

  // Helper for localized object extraction: obj[lang] || obj.uz
  const tObj = (obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.uz || obj.ru || obj.en || '';
  };

  // Toast Helper
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 4500);
  };

  // --------------------------------------------------------------------------
  // INITIALIZATION: Load Accounts DB & Active Session on mount
  // --------------------------------------------------------------------------
  useEffect(() => {
    try {
      const existingAccounts = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
      if (!existingAccounts) {
        localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(DEFAULT_INITIAL_ACCOUNTS));
      }

      const savedSession = localStorage.getItem(STORAGE_KEYS.ACTIVE_SESSION);
      if (savedSession) {
        const user = JSON.parse(savedSession);
        setActiveSession(user);
        loadUserData(user.id);
      } else {
        const primaryUser = DEFAULT_INITIAL_ACCOUNTS[0];
        setActiveSession(primaryUser);
        localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, JSON.stringify(primaryUser));
        loadUserData(primaryUser.id);
      }
    } catch (e) {
      console.error("Initialization error:", e);
    }
  }, []);

  // Sync Preferences to localStorage
  useEffect(() => { localStorage.setItem('ec_lang', lang); }, [lang]);
  useEffect(() => { localStorage.setItem('ec_font', fontScale); }, [fontScale]);
  useEffect(() => { localStorage.setItem('ec_contrast', String(highContrast)); }, [highContrast]);

  // Load isolated user data
  const loadUserData = (userId) => {
    try {
      const key = `${STORAGE_KEYS.USER_DATA_PREFIX}${userId}`;
      const saved = localStorage.getItem(key);
      if (saved) {
        setUserData(JSON.parse(saved));
      } else {
        const fresh = createDefaultUserData(userId);
        localStorage.setItem(key, JSON.stringify(fresh));
        setUserData(fresh);
      }
    } catch (e) {
      console.error("Load user data error:", e);
    }
  };

  // Save isolated user data
  const persistUserData = (updatedData) => {
    if (!activeSession) return;
    setUserData(updatedData);
    try {
      const key = `${STORAGE_KEYS.USER_DATA_PREFIX}${activeSession.id}`;
      localStorage.setItem(key, JSON.stringify(updatedData));
    } catch (e) {
      console.error("Persist user data error:", e);
    }
  };

  // Add an entry to the user's isolated audit log
  const appendAuditLog = (text) => {
    if (!userData) return;
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const updated = {
      ...userData,
      auditLogs: [{ id: `aud-${Date.now()}`, time: timeStr, text }, ...(userData.auditLogs || [])]
    };
    persistUserData(updated);
  };

  // --------------------------------------------------------------------------
  // AUTHENTICATION: Login, Register, Restore, Google OAuth
  // --------------------------------------------------------------------------
  const handleEmailPasswordLogin = (e) => {
    e.preventDefault();
    try {
      const accounts = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACCOUNTS) || '[]');
      const found = accounts.find(
        (a) => a.email.toLowerCase() === loginEmail.trim().toLowerCase() && a.password === loginPassword
      );

      if (found) {
        setActiveSession(found);
        localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, JSON.stringify(found));
        loadUserData(found.id);
        setShowAuthModal(false);
        setLoginEmail('');
        setLoginPassword('');
        triggerToast(`${t.auth.loginSuccess} (${found.name})`);
        setActivePage('dashboard');
      } else {
        triggerToast(t.auth.invalidCredentials);
      }
    } catch (err) {
      triggerToast(t.auth.invalidCredentials);
    }
  };

  const handleRegisterNewAccount = (e) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim() || regPassword.length < 6) {
      triggerToast(t.auth.passwordPlaceholder);
      return;
    }

    try {
      const accounts = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACCOUNTS) || '[]');
      const emailExists = accounts.some(
        (a) => a.email.toLowerCase() === regEmail.trim().toLowerCase()
      );

      if (emailExists) {
        triggerToast(t.auth.emailTaken);
        return;
      }

      const newId = `user-${Date.now()}`;
      const newAccount = {
        id: newId,
        name: regName.trim(),
        email: regEmail.trim().toLowerCase(),
        password: regPassword,
        role: regRole,
        age: regAge || "70",
        registeredDate: new Date().toISOString().split('T')[0],
        isGoogleAuth: false
      };

      const updatedAccounts = [...accounts, newAccount];
      localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(updatedAccounts));

      // Create isolated data workspace for this new account
      const newUserData = createDefaultUserData(newId);
      localStorage.setItem(`${STORAGE_KEYS.USER_DATA_PREFIX}${newId}`, JSON.stringify(newUserData));

      // Set active session
      setActiveSession(newAccount);
      localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, JSON.stringify(newAccount));
      setUserData(newUserData);

      setShowAuthModal(false);
      setRegName('');
      setRegEmail('');
      setRegPassword('');
      triggerToast(t.auth.registerSuccess);
      setActivePage('dashboard');
    } catch (err) {
      console.error(err);
      triggerToast("Xatolik yuz berdi.");
    }
  };

  const handleRestoreAccount = (e) => {
    e.preventDefault();
    if (!restoreEmail.trim() || restoreNewPass.length < 6) {
      triggerToast(t.auth.passwordPlaceholder);
      return;
    }

    try {
      const accounts = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACCOUNTS) || '[]');
      const foundIdx = accounts.findIndex(
        (a) => a.email.toLowerCase() === restoreEmail.trim().toLowerCase()
      );

      if (foundIdx === -1) {
        triggerToast(t.auth.restoreEmailNotFound);
        return;
      }

      accounts[foundIdx].password = restoreNewPass;
      localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));

      const updatedUser = accounts[foundIdx];
      setActiveSession(updatedUser);
      localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, JSON.stringify(updatedUser));
      loadUserData(updatedUser.id);

      setShowRestoreModal(false);
      setRestoreEmail('');
      setRestoreNewPass('');
      triggerToast(t.auth.restoreSuccess);
      setActivePage('dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  const handleGoogleQuickSignIn = (persona) => {
    try {
      const accounts = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACCOUNTS) || '[]');
      let existing = accounts.find((a) => a.email.toLowerCase() === persona.email.toLowerCase());

      if (!existing) {
        existing = {
          id: `user-google-${Date.now()}`,
          name: persona.name,
          email: persona.email,
          password: "google_oauth_verified",
          role: persona.role,
          age: persona.age,
          registeredDate: new Date().toISOString().split('T')[0],
          isGoogleAuth: true
        };
        accounts.push(existing);
        localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
      }

      setActiveSession(existing);
      localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, JSON.stringify(existing));
      loadUserData(existing.id);
      setShowAuthModal(false);
      triggerToast(`${t.auth.loginSuccess} (${existing.name})`);
      setActivePage('dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  const handleSignOut = () => {
    setActiveSession(null);
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
    setUserData(null);
    triggerToast(t.auth.signedOut);
    setActivePage('landing');
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!newPasswordInput || newPasswordInput.length < 6 || !activeSession) return;
    try {
      const accounts = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACCOUNTS) || '[]');
      const updatedAccounts = accounts.map((a) =>
        a.id === activeSession.id ? { ...a, password: newPasswordInput } : a
      );
      localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(updatedAccounts));
      const updatedSession = { ...activeSession, password: newPasswordInput };
      setActiveSession(updatedSession);
      localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, JSON.stringify(updatedSession));
      setNewPasswordInput('');
      triggerToast(t.settings.passUpdatedSuccess);
    } catch (err) {
      console.error(err);
    }
  };

  // --------------------------------------------------------------------------
  // WEB SPEECH API: READ ALOUD & MICROPHONE INPUT (Strict BCP-47 Tag Sync)
  // --------------------------------------------------------------------------
  const speakText = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-US' : 'uz-UZ';
    utterance.rate = 0.85;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const toggleMicListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setChatInput(t.companion.prompts[0]);
      triggerToast("Ovozli savol maydonga kiritildi.");
      return;
    }

    if (isListeningMic) {
      setIsListeningMic(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-US' : 'uz-UZ';
      recognition.onstart = () => setIsListeningMic(true);
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setChatInput(transcript);
        setIsListeningMic(false);
      };
      recognition.onerror = () => setIsListeningMic(false);
      recognition.onend = () => setIsListeningMic(false);
      recognition.start();
    } catch (e) {
      setIsListeningMic(false);
    }
  };

  // --------------------------------------------------------------------------
  // MODULE 1: FACILITIES FILTERING
  // --------------------------------------------------------------------------
  const filteredFacilities = useMemo(() => {
    return TASHKENT_FACILITIES.filter((f) => {
      const categoryMatch = facilityCategory === 'all' || f.category === facilityCategory;
      const q = facilitySearch.toLowerCase().trim();
      if (!q) return categoryMatch;
      const nameStr = tObj(f.name).toLowerCase();
      const distStr = tObj(f.district).toLowerCase();
      const servicesArr = (f.services[lang] || f.services.uz || []).map((s) => s.toLowerCase());
      return categoryMatch && (nameStr.includes(q) || distStr.includes(q) || servicesArr.some((s) => s.includes(q)));
    });
  }, [facilityCategory, facilitySearch, lang]);

  // --------------------------------------------------------------------------
  // MODULE 2: AI MEDICATION EXPLAINER LOGIC
  // --------------------------------------------------------------------------
  const currentSample = CLINICAL_SAMPLES[activeSampleKey] || CLINICAL_SAMPLES.amlodipine;

  const handleSaveMedicationToSchedule = (e) => {
    e.preventDefault();
    if (!modalDoctorConfirmed || !modalMedName.trim() || !userData) return;

    const newMed = {
      id: `med-${Date.now()}`,
      name: modalMedName.trim(),
      instructions: modalMedInstructions.trim(),
      reminderTime: modalMedTime,
      slot: modalMedSlot,
      acknowledgedToday: false
    };

    const updated = {
      ...userData,
      medications: [newMed, ...userData.medications]
    };
    persistUserData(updated);
    appendAuditLog(`${t.organizer.addNewMed}: ${modalMedName.trim()} (${modalMedTime})`);
    setShowAddMedModal(false);
    triggerToast(t.medications.savedSuccess);
    setActivePage('organizer');
  };

  const handleAnalyzeCustomText = (e) => {
    e.preventDefault();
    if (!customPrescriptionText.trim()) return;
    setActiveSampleKey('ambiguous');
    triggerToast("Retsept tahlil qilindi.");
  };

  // --------------------------------------------------------------------------
  // MODULE 3: AI COMPANION LOGIC
  // --------------------------------------------------------------------------
  const handleSendChatMessage = (presetText = null) => {
    const query = (presetText !== null ? presetText : chatInput).trim();
    if (!query) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: query, time: timeStr };
    setChatMessages((prev) => [...prev, userMsg]);
    if (!presetText) setChatInput('');

    // Emergency Triage Detection
    const qLower = query.toLowerCase();
    const isEmergency = [
      "ko'krak", "kokrak", "nafas qis", "og'riq", "infarkt", "insult", "hushdan",
      "боль в груди", "удушье", "трудно дышать", "инфаркт", "инсульт", "обморок",
      "chest pain", "shortness of breath", "heart attack", "stroke", "cannot breathe"
    ].some((k) => qLower.includes(k));

    if (isEmergency) {
      setEmergencyAlertTriggered(true);
      const alertMsg = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        isEmergency: true,
        text: t.companion.emergencyAlert,
        time: timeStr
      };
      setChatMessages((prev) => [...prev, alertMsg]);
      speakText(t.companion.emergencyAlert);
      return;
    }

    // Contextual multilingual responses
    let answer = `${activeSession?.name || ''}, savolingiz qabul qilindi. Dorilarni qabul qilish va sog'lig'ingiz borasida doimo shifokoringiz bergan yozma ko'rsatmalarga amal qiling.`;
    if (lang === 'ru') {
      answer = `${activeSession?.name || ''}, ваш вопрос принят. Обязательно соблюдайте назначения лечащего врача и не меняйте дозировки без консультации.`;
    } else if (lang === 'en') {
      answer = `Thank you, ${activeSession?.name || ''}. Always adhere strictly to the prescription issued by your licensed healthcare provider.`;
    }

    if (qLower.includes('giperton') || qLower.includes('bosim') || qLower.includes('давлен') || qLower.includes('pressure')) {
      answer = lang === 'ru'
        ? "Артериальная гипертония — это повышенное давление. Принимайте назначенные таблетки ежедневно в одно и то же время, даже если сейчас давление в норме."
        : lang === 'en'
        ? "Hypertension means elevated blood pressure. Continue taking prescribed medication daily, even when readings are normal."
        : "Arterial gipertoniya — yuqori qon bosimidir. Bosim normallashgan bo'lsa ham, kardiolog buyurgan dorilarni o'z vaqtida ichishni to'xtatmang.";
    }

    const aiMsg = { id: `ai-${Date.now()}`, role: 'assistant', text: answer, time: timeStr };
    setChatMessages((prev) => [...prev, aiMsg]);
    speakText(answer);
  };

  // --------------------------------------------------------------------------
  // MODULE 4: ORGANIZER ACTIONS
  // --------------------------------------------------------------------------
  const toggleDoseAcknowledged = (medId) => {
    if (!userData) return;
    const updatedMeds = userData.medications.map((m) => {
      if (m.id !== medId) return m;
      const next = !m.acknowledgedToday;
      appendAuditLog(`${m.name} (${m.reminderTime}) — ${next ? "qabul qilindi deb belgilandi" : "belgi bekor qilindi"}`);
      return { ...m, acknowledgedToday: next };
    });
    persistUserData({ ...userData, medications: updatedMeds });
  };

  const handleAddNewDirectMedication = (e) => {
    e.preventDefault();
    if (!newMedNameInput.trim() || !userData) return;
    const newMed = {
      id: `med-${Date.now()}`,
      name: newMedNameInput.trim(),
      instructions: newMedInstructionsInput.trim() || "Shifokor ko'rsatmasi bo'yicha",
      reminderTime: newMedTimeInput,
      slot: newMedSlotInput,
      acknowledgedToday: false
    };
    persistUserData({ ...userData, medications: [newMed, ...userData.medications] });
    appendAuditLog(`${t.organizer.addNewMed}: ${newMedNameInput.trim()}`);
    setNewMedNameInput('');
    setNewMedInstructionsInput('');
    triggerToast(t.medications.savedSuccess);
  };

  const handleAddAppointment = (e) => {
    e.preventDefault();
    if (!newApptFacility.trim() || !newApptDoctor.trim() || !userData) return;
    const newAppt = {
      id: `appt-${Date.now()}`,
      facility: newApptFacility.trim(),
      doctor: newApptDoctor.trim(),
      date: newApptDate,
      time: newApptTime
    };
    persistUserData({ ...userData, appointments: [...userData.appointments, newAppt] });
    appendAuditLog(`Yangi qabul: ${newApptDoctor.trim()} (${newApptDate})`);
    setNewApptFacility('');
    setNewApptDoctor('');
    triggerToast("Ko'rik muvaffaqiyatli rejalashtirildi!");
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNoteInput.trim() || !userData) return;
    const newNote = {
      id: `note-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      text: newNoteInput.trim()
    };
    persistUserData({ ...userData, notes: [newNote, ...userData.notes] });
    setNewNoteInput('');
    triggerToast("Tibbiy qayd saqlandi!");
  };

  const handleDeleteMedication = (id) => {
    if (!userData || !window.confirm(t.organizer.confirmDelete)) return;
    const filtered = userData.medications.filter((m) => m.id !== id);
    persistUserData({ ...userData, medications: filtered });
    appendAuditLog(`Dori o'chirildi (ID: ${id})`);
  };

  // --------------------------------------------------------------------------
  // MODULE 5: CAREGIVER PERMISSION TOGGLES
  // --------------------------------------------------------------------------
  const toggleCaregiverPermission = (key) => {
    if (!userData) return;
    const currentVal = userData.caregiverSettings[key];
    const updatedSettings = {
      ...userData.caregiverSettings,
      [key]: !currentVal
    };
    persistUserData({ ...userData, caregiverSettings: updatedSettings });
    appendAuditLog(`Vasiy ruxsati o'zgartirildi: ${key} = ${!currentVal}`);
  };

  const setAllCaregiverPermissions = (status) => {
    if (!userData) return;
    const updatedSettings = {
      ...userData.caregiverSettings,
      viewMeds: status,
      manageReminders: status,
      viewAppts: status,
      emergencyNotify: status
    };
    persistUserData({ ...userData, caregiverSettings: updatedSettings });
    appendAuditLog(status ? "Barcha vasiy ruxsatlari yoqildi" : "Barcha vasiy ruxsatlari to'xtatildi");
  };

  // --------------------------------------------------------------------------
  // DYNAMIC STYLING & ACCESSIBILITY TOKENS
  // --------------------------------------------------------------------------
  const fontSizeClass = {
    normal: "text-base",
    large: "text-lg",
    xlarge: "text-xl"
  }[fontScale];

  const themeCard = highContrast
    ? "bg-[#000000] text-white border-2 border-[#FACC15]"
    : "bg-white text-[#24312F] border border-[#DCEFE8] shadow-xs";

  const themeSoft = highContrast
    ? "bg-[#000000] text-[#FACC15] border-2 border-[#FACC15]"
    : "bg-[#DCEFE8]/60 text-[#176B67] border border-[#176B67]/20";

  const themeBtnPrimary = highContrast
    ? "bg-[#FACC15] text-black font-black hover:bg-yellow-400 border-2 border-white"
    : "bg-[#176B67] text-white font-bold hover:bg-[#125552] shadow-xs";

  const themeBtnSecondary = highContrast
    ? "bg-[#000000] text-[#FACC15] border-2 border-[#FACC15] hover:bg-neutral-900 font-bold"
    : "bg-[#DCEFE8] text-[#176B67] hover:bg-[#cbe5dc] font-bold";

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${fontSizeClass} ${
        highContrast ? "bg-[#000000] text-white" : "bg-[#F8FAF8] text-[#24312F]"
      }`}
    >
      {/* ==================================================================== */}
      {/* 1. PERSISTENT ACCESSIBILITY & EMERGENCY 103 BAR                      */}
      {/* ==================================================================== */}
      <div
        className={`w-full py-2.5 px-4 border-b ${
          highContrast ? "bg-[#000000] border-[#FACC15] text-white" : "bg-[#176B67] border-[#125552] text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* 103 Quick Dial Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowEmergencyModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs sm:text-sm border-2 border-white shadow-md animate-pulse"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{t.emergencyBtn}</span>
            </button>
            <span className="text-xs font-bold text-white/80 hidden lg:inline">
              {t.platformBadge}
            </span>
          </div>

          {/* Controls: Language, Font Scale, High Contrast, Audio */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Trilingual Selector */}
            <div className="flex items-center bg-black/30 p-1 rounded-xl border border-white/20">
              <Globe className="w-3.5 h-3.5 mx-1.5 text-emerald-200" />
              {[
                { code: 'uz', label: "O'zbek" },
                { code: 'ru', label: "Русский" },
                { code: 'en', label: "English" }
              ].map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-2 py-0.5 rounded-lg text-xs font-black transition ${
                    lang === l.code ? "bg-[#FACC15] text-black" : "text-white hover:bg-white/10"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* Font Scaler */}
            <div className="flex items-center bg-black/30 p-1 rounded-xl border border-white/20">
              <span className="text-xs px-1 text-emerald-200 font-semibold hidden md:inline">
                {t.fontSizeLabel}:
              </span>
              {[
                { id: 'normal', label: 'A' },
                { id: 'large', label: 'A+' },
                { id: 'xlarge', label: 'A++' }
              ].map((fs) => (
                <button
                  key={fs.id}
                  onClick={() => setFontScale(fs.id)}
                  className={`px-2 py-0.5 rounded-lg text-xs font-black transition ${
                    fontScale === fs.id ? "bg-white text-[#176B67]" : "text-white hover:bg-white/10"
                  }`}
                >
                  {fs.label}
                </button>
              ))}
            </div>

            {/* High Contrast */}
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                highContrast
                  ? "bg-[#FACC15] text-black border-white font-black"
                  : "bg-black/30 text-white border-white/25 hover:bg-white/10"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.contrastLabel}</span>
            </button>

            {/* Voice Audio Readback */}
            <button
              onClick={() => {
                if (isSpeaking) stopSpeaking();
                else speakText(t.tagline);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                isSpeaking
                  ? "bg-red-500 text-white border-white animate-pulse"
                  : "bg-black/30 text-white border-white/25 hover:bg-white/10"
              }`}
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{t.ttsLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 2. PRIMARY HEADER & NAVIGATION                                       */}
      {/* ==================================================================== */}
      <header
        className={`sticky top-0 z-30 border-b ${
          highContrast ? "bg-[#000000] border-[#FACC15]" : "bg-white/95 backdrop-blur-md border-[#DCEFE8]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <button onClick={() => setActivePage('landing')} className="flex items-center gap-3 text-left">
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-xs ${
                  highContrast ? "bg-[#FACC15] text-black" : "bg-[#176B67] text-white"
                }`}
              >
                <Heart className="w-6 h-6 fill-current" />
              </div>
              <div>
                <span className={`text-2xl font-black tracking-tight ${highContrast ? "text-[#FACC15]" : "text-[#176B67]"}`}>
                  ElderCare
                </span>
                <p className="text-xs font-semibold opacity-75">{t.tagline}</p>
              </div>
            </button>

            {/* Active User Status & Auth Buttons */}
            <div className="flex items-center gap-2">
              {activeSession ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActivePage('settings')}
                    className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl border text-left hover:shadow-xs transition ${themeCard}`}
                  >
                    <div className="w-8 h-8 rounded-full bg-[#176B67] text-white flex items-center justify-center font-black text-xs">
                      {activeSession.name.charAt(0)}
                    </div>
                    <div className="hidden sm:block">
                      <div className="text-xs font-black flex items-center gap-1">
                        <span>{activeSession.name}</span>
                        {activeSession.isGoogleAuth && <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />}
                      </div>
                      <div className="text-[11px] opacity-75">{activeSession.email}</div>
                    </div>
                  </button>
                  <button
                    onClick={handleSignOut}
                    title={t.signOutBtn}
                    className={`p-2.5 rounded-xl border transition ${themeBtnSecondary}`}
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm ${themeBtnPrimary}`}
                >
                  <LogIn className="w-4 h-4" />
                  <span>{t.signInBtn}</span>
                </button>
              )}
            </div>
          </div>

          {/* 8 Main Navigation Tabs */}
          <nav className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {[
              { id: 'landing', label: t.nav.landing, icon: Home },
              { id: 'dashboard', label: t.nav.dashboard, icon: Activity },
              { id: 'finder', label: t.nav.finder, icon: MapPin },
              { id: 'medications', label: t.nav.medications, icon: Pill },
              { id: 'companion', label: t.nav.companion, icon: MessageSquare },
              { id: 'organizer', label: t.nav.organizer, icon: Calendar },
              { id: 'caregiver', label: t.nav.caregiver, icon: Users },
              { id: 'settings', label: t.nav.settings, icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activePage === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActivePage(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl font-bold whitespace-nowrap text-sm sm:text-base transition ${
                    isActive
                      ? highContrast
                        ? "bg-[#FACC15] text-black border-2 border-white font-black"
                        : "bg-[#176B67] text-white shadow-xs"
                      : highContrast
                      ? "bg-[#000000] text-white border border-[#FACC15]/40"
                      : "bg-transparent text-[#24312F] hover:bg-[#DCEFE8]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Accessible Floating Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 max-w-md px-5 py-4 rounded-2xl shadow-2xl bg-[#176B67] text-white font-bold flex items-center gap-3 border-2 border-[#FACC15]"
        >
          <CheckCircle className="w-5 h-5 text-[#FACC15] shrink-0" />
          <span className="text-sm">{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="ml-auto text-white/80 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 3. MAIN WORKSPACE CONTAINER                                          */}
      {/* ==================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">

        {/* ------------------------------------------------------------------ */}
        {/* TAB 1: LANDING PAGE                                                */}
        {/* ------------------------------------------------------------------ */}
        {activePage === 'landing' && (
          <div className="space-y-8">
            <div
              className={`rounded-3xl p-8 sm:p-12 border relative overflow-hidden ${
                highContrast
                  ? "bg-[#000000] border-2 border-[#FACC15] text-white"
                  : "bg-gradient-to-br from-[#176B67] to-[#104e4b] text-white shadow-md"
              }`}
            >
              <div className="max-w-3xl space-y-5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold border border-white/20">
                  <Shield className="w-4 h-4 text-[#FACC15]" />
                  <span>{t.platformBadge}</span>
                </span>
                <h1 className="text-3xl sm:text-5xl font-black leading-tight">
                  {t.landing.heroTitle}
                </h1>
                <p className="text-white/90 text-base sm:text-lg leading-relaxed">
                  {t.landing.heroSubtitle}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => setActivePage('dashboard')}
                    className="px-6 py-3.5 rounded-2xl bg-[#FACC15] hover:bg-yellow-300 text-black font-black text-base flex items-center gap-2 shadow-md"
                  >
                    <span>{t.landing.ctaPrimary}</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  {!activeSession && (
                    <button
                      onClick={() => {
                        setAuthTab('register');
                        setShowAuthModal(true);
                      }}
                      className="px-6 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold border border-white/30 text-base"
                    >
                      {t.landing.ctaRegister}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* 4 Feature Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: t.landing.feature1Title, desc: t.landing.feature1Desc, icon: Eye },
                { title: t.landing.feature2Title, desc: t.landing.feature2Desc, icon: Pill },
                { title: t.landing.feature3Title, desc: t.landing.feature3Desc, icon: Mic },
                { title: t.landing.feature4Title, desc: t.landing.feature4Desc, icon: Lock }
              ].map((f, idx) => {
                const Icon = f.icon;
                return (
                  <div key={idx} className={`p-6 rounded-3xl space-y-3 ${themeCard}`}>
                    <div className="w-10 h-10 rounded-xl bg-[#176B67] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-extrabold text-lg">{f.title}</h3>
                    <p className="text-sm opacity-85 leading-relaxed">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 2: MAIN DASHBOARD                                              */}
        {/* ------------------------------------------------------------------ */}
        {activePage === 'dashboard' && (
          <div className="space-y-6">
            {/* Welcome Greeting */}
            <div className={`rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${themeSoft}`}>
              <div>
                <h1 className="text-2xl sm:text-4xl font-black">
                  {t.dashboard.welcome}, {activeSession?.name || 'Foydalanuvchi'}!
                </h1>
                <p className="text-sm sm:text-base opacity-90 mt-1">{t.dashboard.subGreeting}</p>
              </div>
              <button
                onClick={() => speakText(`${t.dashboard.welcome}, ${activeSession?.name}. ${t.dashboard.subGreeting}`)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 self-start ${themeBtnPrimary}`}
              >
                <Volume2 className="w-4 h-4" />
                <span>{t.listenBtn}</span>
              </button>
            </div>

            {/* Today's Medication Adherence Progress Bar */}
            <div className={`rounded-3xl p-6 sm:p-8 space-y-4 ${themeCard}`}>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black">{t.dashboard.adherenceTitle}</h2>
                  <p className="text-xs sm:text-sm opacity-75">{t.dashboard.adherenceSub}</p>
                </div>
                {userData && (
                  <span className="text-xs sm:text-sm font-black px-3.5 py-1.5 rounded-full bg-[#176B67] text-white">
                    {userData.medications.filter((m) => m.acknowledgedToday).length} / {userData.medications.length}
                  </span>
                )}
              </div>

              {userData && (
                <div className="w-full h-3.5 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 transition-all duration-300"
                    style={{
                      width: `${
                        userData.medications.length
                          ? Math.round(
                              (userData.medications.filter((m) => m.acknowledgedToday).length /
                                userData.medications.length) *
                                100
                            )
                          : 0
                      }%`
                    }}
                  />
                </div>
              )}

              {/* Medication Checklist */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {userData?.medications.map((m) => (
                  <div
                    key={m.id}
                    className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                      m.acknowledgedToday
                        ? "bg-emerald-50 border-emerald-400 text-emerald-950"
                        : themeCard
                    }`}
                  >
                    <div>
                      <span className="text-xs font-black px-2 py-0.5 rounded bg-[#176B67] text-white">
                        ⏰ {m.reminderTime}
                      </span>
                      <h4 className="font-black text-base mt-1">{m.name}</h4>
                      <p className="text-xs opacity-80">{m.instructions}</p>
                    </div>
                    <button
                      onClick={() => toggleDoseAcknowledged(m.id)}
                      className={`px-4 py-2.5 rounded-xl font-black text-xs flex items-center gap-1.5 transition ${
                        m.acknowledgedToday ? "bg-emerald-700 text-white" : themeBtnPrimary
                      }`}
                    >
                      <Check className="w-4 h-4" />
                      <span>{m.acknowledgedToday ? t.dashboard.takenBadge : t.dashboard.takeAction}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions & Recent Facilities */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={`rounded-3xl p-6 space-y-3 ${themeCard}`}>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-black flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#176B67]" />
                    <span>{t.dashboard.upcomingTitle}</span>
                  </h3>
                  <button
                    onClick={() => setActivePage('organizer')}
                    className="text-xs font-bold text-[#176B67] hover:underline"
                  >
                    {t.dashboard.openOrganizerBtn} →
                  </button>
                </div>
                <div className="space-y-2.5">
                  {userData?.appointments.map((a) => (
                    <div key={a.id} className={`p-3.5 rounded-xl ${themeSoft}`}>
                      <div className="text-xs font-black">📅 {a.date} • ⏰ {a.time}</div>
                      <div className="font-bold text-sm mt-0.5">{a.facility}</div>
                      <div className="text-xs opacity-75">{a.doctor}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`rounded-3xl p-6 space-y-3 ${themeCard}`}>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-black flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#176B67]" />
                    <span>{t.dashboard.recentFacilities}</span>
                  </h3>
                  <button
                    onClick={() => setActivePage('finder')}
                    className="text-xs font-bold text-[#176B67] hover:underline"
                  >
                    {t.dashboard.openFinderBtn} →
                  </button>
                </div>
                <div className="space-y-2.5">
                  {TASHKENT_FACILITIES.slice(0, 2).map((fac) => (
                    <div key={fac.id} className={`p-3.5 rounded-xl flex items-center justify-between ${themeSoft}`}>
                      <div>
                        <div className="font-bold text-sm">{tObj(fac.name)}</div>
                        <div className="text-xs opacity-75">{fac.phone} • {tObj(fac.hours)}</div>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedFacility(fac);
                          setActivePage('finder');
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs ${themeBtnPrimary}`}
                      >
                        {t.viewBtn}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 3: FACILITY FINDER (MODULE 1)                                  */}
        {/* ------------------------------------------------------------------ */}
        {activePage === 'finder' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl sm:text-4xl font-black">{t.finder.title}</h1>
              <p className="opacity-80 text-sm sm:text-base mt-1">{t.finder.subtitle}</p>
            </div>

            {/* Search Input & Category Pills */}
            <div className={`rounded-3xl p-5 space-y-3 ${themeCard}`}>
              <div className="relative">
                <Search className="w-5 h-5 text-[#176B67] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={facilitySearch}
                  onChange={(e) => setFacilitySearch(e.target.value)}
                  placeholder={t.finder.searchPlaceholder}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-300 font-bold text-sm text-slate-900"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: t.finder.all },
                  { id: 'hospitals', label: t.finder.hospitals },
                  { id: 'clinics', label: t.finder.clinics },
                  { id: 'pharmacies', label: t.finder.pharmacies },
                  { id: 'specialists', label: t.finder.specialists }
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setFacilityCategory(c.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold ${
                      facilityCategory === c.id ? themeBtnPrimary : themeBtnSecondary
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Split Map & Directory View */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* SVG Tashkent District Map */}
              <div className={`lg:col-span-7 rounded-3xl p-5 space-y-3 ${themeCard}`}>
                <span className="text-xs font-black uppercase text-[#176B67]">{t.finder.mapTitle}</span>
                <div className="w-full h-80 rounded-2xl bg-[#E8F4F0] border-2 border-[#176B67]/30 overflow-hidden relative">
                  <svg viewBox="0 0 700 400" className="w-full h-full">
                    <rect width="700" height="400" fill={highContrast ? "#050505" : "#E8F4F0"} />
                    <path d="M 30 370 Q 250 240 430 140 T 680 25" stroke="#93C5FD" strokeWidth="16" fill="none" opacity="0.6" />
                    <text x="430" y="45" fill={highContrast ? "#FACC15" : "#176B67"} fontSize="12" fontWeight="900">YUNUSOBOD</text>
                    <text x="140" y="340" fill={highContrast ? "#FACC15" : "#176B67"} fontSize="12" fontWeight="900">CHILONZOR</text>
                    <text x="510" y="140" fill={highContrast ? "#FACC15" : "#176B67"} fontSize="12" fontWeight="900">MIRZO ULUG'BEK</text>
                    <text x="370" y="340" fill={highContrast ? "#FACC15" : "#176B67"} fontSize="12" fontWeight="900">YAKKASAROY</text>

                    {filteredFacilities.map((fac) => {
                      const isSel = selectedFacility.id === fac.id;
                      return (
                        <g key={fac.id} onClick={() => setSelectedFacility(fac)} className="cursor-pointer">
                          {isSel && <circle cx={fac.svgX} cy={fac.svgY} r="24" fill="#FACC15" opacity="0.65" />}
                          <circle cx={fac.svgX} cy={fac.svgY} r="12" fill={fac.category === 'pharmacies' ? '#059669' : '#176B67'} stroke="#fff" strokeWidth="2.5" />
                          <text x={fac.svgX} y={fac.svgY + 24} textAnchor="middle" fill="#000" fontSize="10" fontWeight="900">
                            {tObj(fac.name).slice(0, 16)}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Selected Facility Details */}
                <div className={`p-4 rounded-2xl space-y-2 ${themeSoft}`}>
                  <h3 className="font-black text-lg">{tObj(selectedFacility.name)}</h3>
                  <p className="text-xs">📍 {tObj(selectedFacility.address)} ({tObj(selectedFacility.district)})</p>
                  <p className="text-xs">📞 {selectedFacility.phone} • 🕒 {tObj(selectedFacility.hours)}</p>
                  <div className="flex gap-2 pt-2">
                    <a
                      href={`tel:${selectedFacility.phone}`}
                      className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 ${themeBtnPrimary}`}
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{t.finder.call}</span>
                    </a>
                    <button
                      onClick={() => setDirectionsModalFac(selectedFacility)}
                      className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 ${themeBtnSecondary}`}
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>{t.finder.directions}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Directory Cards */}
              <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-1">
                {filteredFacilities.map((fac) => (
                  <div
                    key={fac.id}
                    onClick={() => setSelectedFacility(fac)}
                    className={`p-4 rounded-2xl cursor-pointer border transition ${
                      selectedFacility.id === fac.id
                        ? "border-[#176B67] ring-2 ring-[#176B67]/25"
                        : themeCard
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-black text-[#176B67] uppercase">{tObj(fac.district)}</span>
                      <span className="text-xs opacity-75">{tObj(fac.hours)}</span>
                    </div>
                    <h4 className="font-bold text-sm sm:text-base mt-1">{tObj(fac.name)}</h4>
                    <p className="text-xs opacity-80 mt-1">{tObj(fac.address)}</p>
                    <p className="text-xs font-bold text-[#176B67] mt-1.5">📞 {fac.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 4: AI MEDICATION EXPLAINER (MODULE 2)                          */}
        {/* ------------------------------------------------------------------ */}
        {activePage === 'medications' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl sm:text-4xl font-black">{t.medications.title}</h1>
              <p className="opacity-80 text-sm sm:text-base mt-1">{t.medications.subtitle}</p>
            </div>

            {/* Critical Safety Notice */}
            <div className="p-4 rounded-2xl bg-amber-100 border-2 border-amber-500 text-amber-950 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm font-black">{t.medications.criticalSafety}</p>
            </div>

            {/* Clinical Preset Buttons */}
            <div className={`p-5 rounded-3xl space-y-3 ${themeCard}`}>
              <span className="text-xs font-black uppercase text-[#176B67]">
                {t.medications.sampleSelector}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {Object.values(CLINICAL_SAMPLES).map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => setActiveSampleKey(sample.id)}
                    className={`p-3.5 rounded-2xl border-2 text-left transition ${
                      activeSampleKey === sample.id
                        ? sample.isAmbiguous
                          ? "bg-red-700 text-white border-yellow-300"
                          : "bg-[#176B67] text-white border-[#176B67]"
                        : sample.isAmbiguous
                        ? "bg-amber-50 text-amber-950 border-amber-400"
                        : themeCard
                    }`}
                  >
                    <span className="text-xs font-bold block opacity-85">{t.medications.ocrConfidence} {sample.confidence}</span>
                    <strong className="text-sm block mt-1">{tObj(sample.name)}</strong>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Prescription Text Box */}
            <form onSubmit={handleAnalyzeCustomText} className={`p-5 rounded-3xl space-y-3 ${themeCard}`}>
              <span className="text-xs font-black uppercase text-[#176B67]">
                {t.medications.customUpload}
              </span>
              <p className="text-xs opacity-75">{t.medications.customUploadPrompt}</p>
              <textarea
                rows={2}
                value={customPrescriptionText}
                onChange={(e) => setCustomPrescriptionText(e.target.value)}
                placeholder="Rp: Tab. ..."
                className="w-full p-3 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
              />
              <button type="submit" className={`px-4 py-2 rounded-xl text-xs ${themeBtnPrimary}`}>
                {t.medications.analyzeCustomBtn}
              </button>
            </form>

            {/* 8-Section Breakdown */}
            <div className={`rounded-3xl p-6 sm:p-8 space-y-5 ${themeCard}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b">
                <div>
                  <span className="text-xs font-bold opacity-75">{t.medications.s1}</span>
                  <h2 className="text-xl sm:text-2xl font-black">{tObj(currentSample.name)}</h2>
                </div>
                {currentSample.isAmbiguous ? (
                  <span className="px-3.5 py-1.5 rounded-xl bg-red-100 text-red-800 text-xs font-black border border-red-300">
                    {t.medications.blockedSaving}
                  </span>
                ) : (
                  <button
                    onClick={() => {
                      setModalMedName(tObj(currentSample.name));
                      setModalMedInstructions(tObj(currentSample.exactInstructions));
                      setModalMedTime(currentSample.defaultTime || '08:30');
                      setModalMedSlot(currentSample.defaultSlot || 'morning');
                      setModalDoctorConfirmed(false);
                      setShowAddMedModal(true);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-1.5 ${themeBtnPrimary}`}
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t.medications.saveToOrganizer}</span>
                  </button>
                )}
              </div>

              {/* OCR Box */}
              <div className="p-4 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs whitespace-pre-line">
                <span className="text-white block font-sans font-bold mb-1">{t.medications.s2}:</span>
                {currentSample.ocrText}
              </div>

              {/* Uses & Instructions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={`p-4 rounded-2xl space-y-1 ${themeSoft}`}>
                  <h4 className="font-bold text-sm">{t.medications.s3}</h4>
                  <p className="text-xs leading-relaxed">{tObj(currentSample.purpose)}</p>
                </div>
                <div className={`p-4 rounded-2xl space-y-1 ${themeSoft}`}>
                  <h4 className="font-bold text-sm">{t.medications.s4}</h4>
                  <p className="text-xs font-bold leading-relaxed">{tObj(currentSample.exactInstructions)}</p>
                </div>
              </div>

              {/* Warnings & Storage */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 space-y-1">
                  <h4 className="font-bold text-sm">{t.medications.s5}</h4>
                  <p className="text-xs leading-relaxed">{tObj(currentSample.warnings)}</p>
                </div>
                <div className={`p-4 rounded-2xl space-y-1 ${themeSoft}`}>
                  <h4 className="font-bold text-sm">{t.medications.s6}</h4>
                  <p className="text-xs leading-relaxed">{tObj(currentSample.storage)}</p>
                </div>
              </div>

              {/* Missing Info & Doctor Questions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={`p-4 rounded-2xl border-2 space-y-1 ${currentSample.isAmbiguous ? "bg-red-50 border-red-500 text-red-950" : themeSoft}`}>
                  <h4 className="font-bold text-sm">{t.medications.s7}</h4>
                  <p className="text-xs font-bold leading-relaxed">{tObj(currentSample.missing)}</p>
                </div>
                <div className={`p-4 rounded-2xl space-y-1 ${themeSoft}`}>
                  <h4 className="font-bold text-sm">{t.medications.s8}</h4>
                  <ul className="list-disc list-inside text-xs space-y-1">
                    {(currentSample.questions[lang] || currentSample.questions.uz || []).map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Modal to Save Verified Medication */}
            {showAddMedModal && (
              <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
                <form
                  onSubmit={handleSaveMedicationToSchedule}
                  className={`max-w-md w-full rounded-3xl p-6 space-y-4 ${themeCard}`}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-black text-lg">{t.medications.modalTitle}</h3>
                    <button type="button" onClick={() => setShowAddMedModal(false)}>
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div>
                    <label className="text-xs font-bold block mb-1">{t.medications.medName}</label>
                    <input
                      type="text"
                      required
                      value={modalMedName}
                      onChange={(e) => setModalMedName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold block mb-1">{t.medications.medDosage}</label>
                    <textarea
                      rows={2}
                      required
                      value={modalMedInstructions}
                      onChange={(e) => setModalMedInstructions(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs font-bold block mb-1">{t.medications.medTime}</label>
                      <input
                        type="time"
                        value={modalMedTime}
                        onChange={(e) => setModalMedTime(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold block mb-1">{t.medications.medSlot}</label>
                      <select
                        value={modalMedSlot}
                        onChange={(e) => setModalMedSlot(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
                      >
                        <option value="morning">{t.medications.slotMorning}</option>
                        <option value="afternoon">{t.medications.slotAfternoon}</option>
                        <option value="evening">{t.medications.slotEvening}</option>
                      </select>
                    </div>
                  </div>

                  <label className="flex items-start gap-2 p-3 rounded-xl bg-emerald-50 text-emerald-950 border border-emerald-400 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={modalDoctorConfirmed}
                      onChange={(e) => setModalDoctorConfirmed(e.target.checked)}
                      className="mt-1"
                    />
                    <span className="text-xs font-bold">{t.medications.doctorConfirmCheckbox}</span>
                  </label>

                  <div className="flex gap-2">
                    <button type="submit" disabled={!modalDoctorConfirmed} className={`flex-1 py-2.5 rounded-xl text-xs ${themeBtnPrimary}`}>
                      {t.saveBtn}
                    </button>
                    <button type="button" onClick={() => setShowAddMedModal(false)} className={`px-4 py-2.5 rounded-xl text-xs ${themeBtnSecondary}`}>
                      {t.cancelBtn}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 5: AI COMPANION (MODULE 3)                                     */}
        {/* ------------------------------------------------------------------ */}
        {activePage === 'companion' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl sm:text-4xl font-black">{t.companion.title}</h1>
                <p className="opacity-80 text-sm sm:text-base">{t.companion.subtitle}</p>
              </div>
              <button
                onClick={() => {
                  setEmergencyAlertTriggered(false);
                  setChatMessages([]);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs ${themeBtnSecondary}`}
              >
                {t.companion.clear}
              </button>
            </div>

            {/* Emergency 103 Banner */}
            {emergencyAlertTriggered && (
              <div className="p-4 rounded-2xl bg-red-600 text-white border-2 border-yellow-300 flex items-center justify-between gap-3 shadow-lg">
                <span className="text-xs sm:text-sm font-black">{t.companion.emergencyAlert}</span>
                <button
                  onClick={() => setShowEmergencyModal(true)}
                  className="px-3 py-1.5 rounded-xl bg-yellow-300 text-black font-black text-xs shrink-0"
                >
                  🚑 103
                </button>
              </div>
            )}

            {/* Preset Questions */}
            <div className={`p-4 rounded-2xl space-y-2 ${themeCard}`}>
              <span className="text-xs font-bold opacity-75 uppercase">Tezkor savollar / Часто задаваемые:</span>
              <div className="flex flex-wrap gap-2">
                {t.companion.prompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendChatMessage(p)}
                    className={`px-3 py-1.5 rounded-xl text-xs ${idx === 4 ? "bg-red-100 text-red-900 border border-red-300 font-bold" : themeBtnSecondary}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Stream */}
            <div className={`p-5 rounded-3xl space-y-3 min-h-[300px] max-h-[420px] overflow-y-auto ${themeCard}`}>
              {chatMessages.length === 0 && (
                <div className={`p-4 rounded-2xl ${themeSoft}`}>
                  <p className="text-xs sm:text-sm font-semibold">{t.companion.welcomeMsg}</p>
                </div>
              )}
              {chatMessages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? "items-end" : "items-start"}`}>
                  <div
                    className={`p-3.5 rounded-2xl max-w-[85%] text-xs sm:text-sm leading-relaxed font-semibold ${
                      msg.role === 'user'
                        ? "bg-[#176B67] text-white"
                        : msg.isEmergency
                        ? "bg-red-100 text-red-950 border border-red-500 font-bold"
                        : themeSoft
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className="text-[10px] opacity-70 block text-right mt-1">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Bar */}
            <div className={`p-3 rounded-2xl flex items-center gap-2 ${themeCard}`}>
              <button
                onClick={toggleMicListening}
                className={`p-3 rounded-xl transition ${
                  isListeningMic ? "bg-red-600 text-white animate-pulse" : themeBtnSecondary
                }`}
                title={t.companion.micStart}
              >
                {isListeningMic ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                placeholder={isListeningMic ? t.companion.micListening : "Savolingizni yozing..."}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
              />
              <button onClick={() => handleSendChatMessage()} className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm ${themeBtnPrimary}`}>
                {t.companion.send}
              </button>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 6: MY HEALTHCARE ORGANIZER (MODULE 4)                          */}
        {/* ------------------------------------------------------------------ */}
        {activePage === 'organizer' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl sm:text-4xl font-black">{t.organizer.title}</h1>
              <p className="opacity-80 text-sm sm:text-base">{t.organizer.subtitle}</p>
            </div>

            {/* Direct Add Medication Form */}
            <form onSubmit={handleAddNewDirectMedication} className={`p-6 rounded-3xl space-y-4 ${themeCard}`}>
              <h3 className="font-black text-base flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#176B67]" />
                <span>{t.organizer.addNewMed}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  required
                  placeholder={t.medications.medName}
                  value={newMedNameInput}
                  onChange={(e) => setNewMedNameInput(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                />
                <input
                  type="text"
                  placeholder={t.medications.medDosage}
                  value={newMedInstructionsInput}
                  onChange={(e) => setNewMedInstructionsInput(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                />
                <input
                  type="time"
                  value={newMedTimeInput}
                  onChange={(e) => setNewMedTimeInput(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                />
                <button type="submit" className={`py-2 rounded-xl text-xs ${themeBtnPrimary}`}>
                  {t.saveBtn}
                </button>
              </div>
            </form>

            {/* Daily Schedule List */}
            <div className={`p-6 rounded-3xl space-y-3 ${themeCard}`}>
              <h3 className="font-black text-lg flex items-center gap-2">
                <Pill className="w-5 h-5 text-[#176B67]" />
                <span>{t.organizer.tabMeds}</span>
              </h3>

              {userData?.medications.length === 0 ? (
                <p className="text-xs opacity-75">{t.organizer.noMeds}</p>
              ) : (
                <div className="space-y-2.5">
                  {userData?.medications.map((m) => (
                    <div
                      key={m.id}
                      className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                        m.acknowledgedToday ? "bg-emerald-50 border-emerald-400" : themeCard
                      }`}
                    >
                      <div>
                        <span className="text-xs font-black px-2 py-0.5 rounded bg-[#176B67] text-white">
                          ⏰ {m.reminderTime}
                        </span>
                        <h4 className="font-bold text-base mt-1">{m.name}</h4>
                        <p className="text-xs opacity-80">{m.instructions}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleDoseAcknowledged(m.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                            m.acknowledgedToday ? "bg-emerald-700 text-white" : themeBtnPrimary
                          }`}
                        >
                          {m.acknowledgedToday ? t.dashboard.takenBadge : t.dashboard.takeAction}
                        </button>
                        <button
                          onClick={() => handleDeleteMedication(m.id)}
                          className="p-2 rounded-xl bg-rose-100 text-rose-700 hover:bg-rose-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Appointments & Notes Forms */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Appointments */}
              <div className={`p-6 rounded-3xl space-y-4 ${themeCard}`}>
                <h3 className="font-black text-base flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#176B67]" />
                  <span>{t.organizer.tabAppts}</span>
                </h3>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {userData?.appointments.map((a) => (
                    <div key={a.id} className={`p-3 rounded-xl text-xs ${themeSoft}`}>
                      <div className="font-black">📅 {a.date} • {a.time}</div>
                      <div className="font-bold">{a.facility}</div>
                      <div className="opacity-80">{a.doctor}</div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddAppointment} className="space-y-2 pt-2 border-t">
                  <input
                    type="text"
                    required
                    placeholder="Muassasa nomi / Название клиники..."
                    value={newApptFacility}
                    onChange={(e) => setNewApptFacility(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Shifokor ismi / Имя врача..."
                    value={newApptDoctor}
                    onChange={(e) => setNewApptDoctor(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      value={newApptDate}
                      onChange={(e) => setNewApptDate(e.target.value)}
                      className="px-2 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                    />
                    <input
                      type="time"
                      value={newApptTime}
                      onChange={(e) => setNewApptTime(e.target.value)}
                      className="px-2 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                    />
                  </div>
                  <button type="submit" className={`w-full py-2 rounded-xl text-xs ${themeBtnPrimary}`}>
                    {t.organizer.addNewAppt}
                  </button>
                </form>
              </div>

              {/* Medical Notes */}
              <div className={`p-6 rounded-3xl space-y-4 ${themeCard}`}>
                <h3 className="font-black text-base flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#176B67]" />
                  <span>{t.organizer.tabNotes}</span>
                </h3>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {userData?.notes.map((n) => (
                    <div key={n.id} className={`p-3 rounded-xl text-xs space-y-1 ${themeSoft}`}>
                      <span className="font-mono text-[10px] opacity-75">{n.date}</span>
                      <p className="font-semibold">{n.text}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddNote} className="space-y-2 pt-2 border-t">
                  <textarea
                    rows={2}
                    required
                    placeholder="Qon bosimi, tana harorati yoki dori ta'siri haqida qayd..."
                    value={newNoteInput}
                    onChange={(e) => setNewNoteInput(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                  />
                  <button type="submit" className={`w-full py-2 rounded-xl text-xs ${themeBtnPrimary}`}>
                    {t.organizer.addNewNote}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 7: CAREGIVER CONNECTION (MODULE 5)                             */}
        {/* ------------------------------------------------------------------ */}
        {activePage === 'caregiver' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl sm:text-4xl font-black">{t.caregiver.title}</h1>
              <p className="opacity-80 text-sm sm:text-base mt-1">{t.caregiver.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Permission Controls */}
              <div className={`lg:col-span-6 p-6 rounded-3xl space-y-4 ${themeCard}`}>
                <div className="flex justify-between items-center pb-3 border-b">
                  <div>
                    <span className="text-xs font-bold opacity-75">{t.caregiver.assignedCaregiver}</span>
                    <h3 className="font-black text-lg">{userData?.caregiverSettings.assignedName}</h3>
                    <p className="text-xs opacity-75">{userData?.caregiverSettings.assignedPhone}</p>
                  </div>
                  <div className="flex gap-1.5">
                    <button onClick={() => setAllCaregiverPermissions(true)} className={`px-2.5 py-1 rounded-lg text-xs ${themeBtnSecondary}`}>
                      {t.caregiver.restoreAll}
                    </button>
                    <button onClick={() => setAllCaregiverPermissions(false)} className="px-2.5 py-1 rounded-lg text-xs bg-rose-100 text-rose-700">
                      {t.caregiver.revokeAll}
                    </button>
                  </div>
                </div>

                {/* 4 Granular Switches */}
                <div className="space-y-2">
                  {[
                    { key: 'viewMeds', label: t.caregiver.permViewMeds },
                    { key: 'manageReminders', label: t.caregiver.permManageReminders },
                    { key: 'viewAppts', label: t.caregiver.permViewAppts },
                    { key: 'emergencyNotify', label: t.caregiver.permEmergencyNotify }
                  ].map((perm) => {
                    const isAllowed = userData?.caregiverSettings[perm.key];
                    return (
                      <button
                        key={perm.key}
                        onClick={() => toggleCaregiverPermission(perm.key)}
                        className={`w-full p-3.5 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition ${
                          isAllowed ? "bg-emerald-50 border-emerald-400 text-emerald-950" : "bg-slate-100 border-slate-300 text-slate-500"
                        }`}
                      >
                        <span>{perm.label}</span>
                        {isAllowed ? <Unlock className="w-4 h-4 text-emerald-700" /> : <Lock className="w-4 h-4 text-slate-400" />}
                      </button>
                    );
                  })}
                </div>

                {/* Audit Logs */}
                <div className="pt-3 border-t space-y-2">
                  <span className="text-xs font-black uppercase text-[#176B67]">{t.caregiver.auditTitle}</span>
                  <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1 text-xs">
                    {userData?.auditLogs.map((a) => (
                      <div key={a.id} className="p-2 rounded-lg bg-slate-100 text-slate-800 flex justify-between gap-2">
                        <span>{a.text}</span>
                        <span className="font-mono text-[10px] opacity-75">{a.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Caregiver Mobile View Simulator */}
              <div className="lg:col-span-6 p-6 rounded-3xl bg-slate-900 text-white border-2 border-[#176B67] space-y-4">
                <div>
                  <span className="text-xs font-bold text-[#FACC15] uppercase">{t.caregiver.simulatorTitle}</span>
                  <p className="text-xs text-slate-400 mt-0.5">{t.caregiver.simNotice}</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-800 space-y-2">
                  <span className="text-xs font-bold text-emerald-300 uppercase">{t.organizer.tabMeds}:</span>
                  {userData?.caregiverSettings.viewMeds ? (
                    <div className="space-y-1.5 pt-1">
                      {userData.medications.map((m) => (
                        <div key={m.id} className="p-2.5 rounded-xl bg-slate-900 text-xs flex justify-between items-center">
                          <span>{m.name} ({m.reminderTime})</span>
                          <span className={m.acknowledgedToday ? "text-emerald-400" : "text-amber-400"}>
                            {m.acknowledgedToday ? t.dashboard.takenBadge : "Kutilmoqda / Pending"}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-rose-300">🔒 Ruxsat berilmagan / Hidden</p>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-slate-800 space-y-2">
                  <span className="text-xs font-bold text-emerald-300 uppercase">{t.organizer.tabAppts}:</span>
                  {userData?.caregiverSettings.viewAppts ? (
                    <div className="space-y-1.5 pt-1">
                      {userData.appointments.map((a) => (
                        <div key={a.id} className="p-2.5 rounded-xl bg-slate-900 text-xs">
                          📅 {a.date} • {a.time} — {a.facility} ({a.doctor})
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-rose-300">🔒 Ruxsat berilmagan / Hidden</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 8: USER PROFILE & SETTINGS (MODULE 6)                          */}
        {/* ------------------------------------------------------------------ */}
        {activePage === 'settings' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div>
              <h1 className="text-2xl sm:text-4xl font-black">{t.settings.title}</h1>
              <p className="opacity-80 text-sm sm:text-base mt-1">{t.settings.subtitle}</p>
            </div>

            <div className={`p-6 rounded-3xl space-y-5 ${themeCard}`}>
              {/* Account Overview */}
              <div className="space-y-2 pb-4 border-b">
                <h3 className="font-black text-lg">{t.settings.accountInfo}</h3>
                <div className="text-xs sm:text-sm space-y-1">
                  <div><strong>{t.settings.name}</strong> {activeSession?.name}</div>
                  <div><strong>{t.settings.email}</strong> {activeSession?.email}</div>
                  <div><strong>{t.settings.role}</strong> {activeSession?.role}</div>
                  <div><strong>{t.settings.registeredDate}</strong> {activeSession?.registeredDate}</div>
                </div>
              </div>

              {/* Password Management */}
              <form onSubmit={handleChangePassword} className="space-y-3 pb-4 border-b">
                <h4 className="font-bold text-sm">{t.settings.changePassword}</h4>
                <div className="flex gap-2">
                  <input
                    type="password"
                    required
                    placeholder={t.settings.newPassPlaceholder}
                    value={newPasswordInput}
                    onChange={(e) => setNewPasswordInput(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                  />
                  <button type="submit" className={`px-4 py-2 rounded-xl text-xs ${themeBtnPrimary}`}>
                    {t.settings.updatePassBtn}
                  </button>
                </div>
              </form>

              {/* Data Export & Reset */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                <button
                  onClick={() => {
                    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userData, null, 2));
                    const dl = document.createElement('a');
                    dl.setAttribute("href", dataStr);
                    dl.setAttribute("download", `eldercare_backup_${activeSession?.email || 'user'}.json`);
                    dl.click();
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 ${themeBtnSecondary}`}
                >
                  <Download className="w-4 h-4" />
                  <span>{t.settings.exportData}</span>
                </button>

                <button
                  onClick={() => {
                    if (window.confirm(t.settings.resetConfirm) && activeSession) {
                      const clean = createDefaultUserData(activeSession.id);
                      persistUserData(clean);
                      triggerToast("Foydalanuvchi ma'lumotlari tozalandi.");
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs bg-rose-600 text-white font-bold hover:bg-rose-700 flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.settings.resetProfile}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ==================================================================== */}
      {/* 4. TRUE MULTI-ACCOUNT AUTH & REGISTRATION MODAL                      */}
      {/* ==================================================================== */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
          <div className={`max-w-md w-full rounded-3xl p-6 sm:p-8 space-y-4 max-h-[92vh] overflow-y-auto ${themeCard}`}>
            <div className="flex justify-between items-center">
              <h3 className="font-black text-xl">ElderCare</h3>
              <button onClick={() => setShowAuthModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Auth Mode Tabs */}
            <div className="flex rounded-xl bg-slate-100 p-1 border">
              <button
                onClick={() => setAuthTab('login')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-black transition ${
                  authTab === 'login' ? "bg-[#176B67] text-white" : "text-slate-700"
                }`}
              >
                {t.auth.tabLogin}
              </button>
              <button
                onClick={() => setAuthTab('register')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-black transition ${
                  authTab === 'register' ? "bg-[#176B67] text-white" : "text-slate-700"
                }`}
              >
                {t.auth.tabRegister}
              </button>
              <button
                onClick={() => setAuthTab('google')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-black transition ${
                  authTab === 'google' ? "bg-[#176B67] text-white" : "text-slate-700"
                }`}
              >
                {t.auth.tabGoogle}
              </button>
            </div>

            {/* Form: Email & Password Login */}
            {authTab === 'login' && (
              <form onSubmit={handleEmailPasswordLogin} className="space-y-3 pt-2">
                <div>
                  <label className="text-xs font-bold block mb-1">{t.auth.emailLabel}</label>
                  <input
                    type="email"
                    required
                    placeholder={t.auth.emailPlaceholder}
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">{t.auth.passwordLabel}</label>
                  <input
                    type="password"
                    required
                    placeholder={t.auth.passwordPlaceholder}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-900"
                  />
                </div>
                <div className="flex justify-between items-center text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAuthModal(false);
                      setShowRestoreModal(true);
                    }}
                    className="text-[#176B67] font-bold hover:underline"
                  >
                    {t.auth.forgotPasswordLink}
                  </button>
                </div>
                <button type="submit" className={`w-full py-3 rounded-xl text-xs sm:text-sm ${themeBtnPrimary}`}>
                  {t.auth.submitLogin}
                </button>
              </form>
            )}

            {/* Form: Register New Account */}
            {authTab === 'register' && (
              <form onSubmit={handleRegisterNewAccount} className="space-y-3 pt-2">
                <div>
                  <label className="text-xs font-bold block mb-1">{t.auth.fullNameLabel}</label>
                  <input
                    type="text"
                    required
                    placeholder={t.auth.fullNamePlaceholder}
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">{t.auth.emailLabel}</label>
                  <input
                    type="email"
                    required
                    placeholder={t.auth.emailPlaceholder}
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">{t.auth.passwordLabel}</label>
                  <input
                    type="password"
                    required
                    placeholder={t.auth.passwordPlaceholder}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-900"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-bold block mb-1">{t.auth.roleLabel}</label>
                    <select
                      value={regRole}
                      onChange={(e) => setRegRole(e.target.value)}
                      className="w-full px-2 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                    >
                      <option value="patient">{t.userRolePatient}</option>
                      <option value="caregiver">{t.userRoleCaregiver}</option>
                      <option value="doctor">{t.userRoleDoctor}</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">{t.auth.ageLabel}</label>
                    <input
                      type="number"
                      placeholder={t.auth.agePlaceholder}
                      value={regAge}
                      onChange={(e) => setRegAge(e.target.value)}
                      className="w-full px-2 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
                    />
                  </div>
                </div>
                <button type="submit" className={`w-full py-3 rounded-xl text-xs sm:text-sm ${themeBtnPrimary}`}>
                  {t.auth.submitRegister}
                </button>
              </form>
            )}

            {/* Google OAuth Quick Sign In */}
            {authTab === 'google' && (
              <div className="space-y-3 pt-2">
                <p className="text-xs opacity-80">{t.auth.googleDesc}</p>
                <div className="space-y-2">
                  {DEFAULT_INITIAL_ACCOUNTS.map((persona) => (
                    <button
                      key={persona.id}
                      onClick={() => handleGoogleQuickSignIn(persona)}
                      className={`w-full p-3 rounded-xl border text-left flex items-center justify-between ${themeSoft}`}
                    >
                      <div>
                        <div className="font-bold text-xs">{persona.name}</div>
                        <div className="text-[11px] opacity-75">{persona.email}</div>
                      </div>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 5. RESTORE ACCOUNT / FORGOT PASSWORD MODAL                           */}
      {/* ==================================================================== */}
      {showRestoreModal && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleRestoreAccount}
            className={`max-w-md w-full rounded-3xl p-6 sm:p-8 space-y-4 ${themeCard}`}
          >
            <div className="flex justify-between items-center">
              <h3 className="font-black text-xl flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-[#176B67]" />
                <span>{t.auth.restoreTitle}</span>
              </h3>
              <button type="button" onClick={() => setShowRestoreModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs opacity-80">{t.auth.restoreDesc}</p>
            <div>
              <label className="text-xs font-bold block mb-1">{t.auth.emailLabel}</label>
              <input
                type="email"
                required
                placeholder={t.auth.emailPlaceholder}
                value={restoreEmail}
                onChange={(e) => setRestoreEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="text-xs font-bold block mb-1">{t.auth.passwordLabel}</label>
              <input
                type="password"
                required
                placeholder={t.auth.passwordPlaceholder}
                value={restoreNewPass}
                onChange={(e) => setRestoreNewPass(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-900"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button type="submit" className={`flex-1 py-2.5 rounded-xl text-xs ${themeBtnPrimary}`}>
                {t.auth.restoreSubmit}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowRestoreModal(false);
                  setShowAuthModal(true);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs ${themeBtnSecondary}`}
              >
                {t.cancelBtn}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 6. DIRECTIONS / ROUTE MODAL                                          */}
      {/* ==================================================================== */}
      {directionsModalFac && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
          <div className={`max-w-md w-full rounded-3xl p-6 space-y-4 ${themeCard}`}>
            <div className="flex justify-between items-center">
              <h3 className="font-black text-lg flex items-center gap-2">
                <Navigation className="w-5 h-5 text-[#176B67]" />
                <span>{t.finder.directionsModalTitle}</span>
              </h3>
              <button onClick={() => setDirectionsModalFac(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <h4 className="font-black text-base">{tObj(directionsModalFac.name)}</h4>
              <p className="text-xs">📍 {tObj(directionsModalFac.address)} ({tObj(directionsModalFac.district)})</p>
              <div className={`p-3 rounded-xl space-y-1 ${themeSoft}`}>
                <span className="text-xs font-black block">{t.finder.routeEstimatedTime}</span>
                <p className="text-xs font-bold">~15-20 daqiqa / мин / mins</p>
                <span className="text-xs font-black block pt-1">{t.finder.publicTransport}</span>
                <p className="text-xs leading-relaxed">{tObj(directionsModalFac.transitInfo)}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <a
                href={`tel:${directionsModalFac.phone}`}
                className={`flex-1 py-2.5 rounded-xl text-xs text-center flex items-center justify-center gap-1.5 ${themeBtnPrimary}`}
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{t.finder.call}</span>
              </a>
              <button
                onClick={() => setDirectionsModalFac(null)}
                className={`px-4 py-2.5 rounded-xl text-xs ${themeBtnSecondary}`}
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 7. 103 EMERGENCY SOS MODAL                                           */}
      {/* ==================================================================== */}
      {showEmergencyModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-3xl p-6 bg-red-700 text-white border-4 border-yellow-300 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-6 h-6 text-yellow-300 animate-bounce" />
                <h3 className="text-xl font-black">103 TEZ YORDAM / СКОРАЯ</h3>
              </div>
              <button onClick={() => setShowEmergencyModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs font-bold text-red-100">
              Ko'krak qafasidagi og'riq, nafas qisishi yoki dori dozasini oshirib yuborish holatlarida zudlik bilan qo'ng'iroq qiling!
            </p>
            <div className="space-y-2">
              <a
                href="tel:103"
                className="w-full py-3.5 px-4 rounded-2xl bg-yellow-300 text-black font-black text-center block text-base shadow-md"
              >
                🚑 103 — Davlat Tez Tibbiy Yordam Xizmati
              </a>
              <a
                href="tel:+998901234567"
                className="w-full py-3 px-4 rounded-2xl bg-white text-slate-900 font-bold text-center block text-xs"
              >
                👩 Vasiy: Dilnoza Karimova (+998 90 123-45-67)
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer
        className={`py-4 px-4 border-t text-xs text-center ${
          highContrast ? "bg-[#000000] border-[#FACC15] text-slate-400" : "bg-white border-[#DCEFE8] text-slate-500"
        }`}
      >
        <p className="font-bold">{t.appName} — {t.tagline}</p>
        <p className="text-[11px] opacity-75 mt-0.5">{t.auth.dataSavedLocally}</p>
      </footer>
    </div>
  );
}
