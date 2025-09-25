// Designer Creativity - Main JavaScript File

// Global Variables
let isPlaying = false;
let selectedColors = [];
let selectedLogoType = '';
let currentServiceType = '';

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    hideLoader();
    initializeNavigation();
    initializeMusicControl();
    initializeContactForm();
    initializeScrollAnimations();
    initializeMobileMenu();
    
    // Auto-start background music after 2 seconds
    setTimeout(() => {
        if (!isPlaying) {
            toggleBackgroundMusic();
        }
    }, 2000);
}

// Hide Loader
function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1500);
    }
}

// Navigation Functions
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            scrollToSection(target.substring(1));
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu if open
            closeMobileMenu();
        });
    });
    
    // Update active nav on scroll
    window.addEventListener('scroll', updateActiveNav);
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Mobile Menu Functions
function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.querySelector('#mobileMenuBtn i');
    
    if (mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
    } else {
        closeMobileMenu();
    }
}

function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.querySelector('#mobileMenuBtn i');
    
    if (mobileMenu && menuIcon) {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    }
}

// Music Control Functions
function initializeMusicControl() {
    const musicToggle = document.getElementById('musicToggle');
    const backgroundMusic = document.getElementById('backgroundMusic');
    
    if (musicToggle && backgroundMusic) {
        musicToggle.addEventListener('click', toggleBackgroundMusic);
        
        // Set initial volume
        backgroundMusic.volume = 0.3;
        
        // Handle music loading
        backgroundMusic.addEventListener('canplaythrough', function() {
            console.log('Background music loaded successfully');
        });
        
        backgroundMusic.addEventListener('error', function() {
            console.warn('Background music failed to load');
            musicToggle.style.display = 'none';
        });
    }
}

function toggleBackgroundMusic() {
    const backgroundMusic = document.getElementById('backgroundMusic');
    const musicIcon = document.getElementById('musicIcon');
    const musicToggle = document.getElementById('musicToggle');
    
    if (!backgroundMusic || !musicIcon) return;
    
    if (isPlaying) {
        backgroundMusic.pause();
        musicIcon.classList.remove('fa-volume-up');
        musicIcon.classList.add('fa-volume-mute');
        musicToggle.classList.add('muted');
        isPlaying = false;
    } else {
        backgroundMusic.play().then(() => {
            musicIcon.classList.remove('fa-volume-mute');
            musicIcon.classList.add('fa-volume-up');
            musicToggle.classList.remove('muted');
            isPlaying = true;
        }).catch(error => {
            console.warn('Failed to play background music:', error);
        });
    }
}

// Service Details Functions
function showServiceDetails(serviceType) {
    currentServiceType = serviceType;
    const modal = document.getElementById('serviceModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');
    
    const serviceDetails = getServiceDetails(serviceType);
    
    modalTitle.textContent = serviceDetails.title;
    modalContent.innerHTML = serviceDetails.content;
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    // Initialize color picker and logo type selector if needed
    if (serviceType === 'graphic') {
        initializeColorPicker();
        initializeLogoTypeSelector();
    }
}

function closeServiceModal() {
    const modal = document.getElementById('serviceModal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    
    // Reset selections
    selectedColors = [];
    selectedLogoType = '';
}

function getServiceDetails(serviceType) {
    const services = {
        graphic: {
            title: 'خدمة التصميم الجرافيكي',
            content: `
                <div class="space-y-6">
                    <div class="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-xl p-6">
                        <h4 class="text-xl font-bold text-white mb-4">اختر ألوانك المفضلة</h4>
                        <p class="text-gray-300 mb-4">حدد الألوان التي تفضلها لمشروعك (يمكنك اختيار عدة ألوان)</p>
                        <div id="colorPalette" class="color-palette">
                            <!-- Colors will be populated by JavaScript -->
                        </div>
                        <div id="selectedColorsDisplay" class="mt-4">
                            <span class="text-gray-300">الألوان المختارة: </span>
                            <span id="selectedColorsText" class="text-white font-semibold">لم يتم اختيار ألوان بعد</span>
                        </div>
                    </div>
                    
                    <div class="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl p-6">
                        <h4 class="text-xl font-bold text-white mb-4">اختر نوع الشعار</h4>
                        <div id="logoTypeSelector" class="logo-type-grid">
                            <!-- Logo types will be populated by JavaScript -->
                        </div>
                    </div>
                    
                    <div class="bg-gradient-to-r from-green-900/30 to-blue-900/30 rounded-xl p-6">
                        <h4 class="text-xl font-bold text-white mb-4">تفاصيل إضافية</h4>
                        <div class="space-y-4">
                            <div>
                                <label class="form-label">اسم الشركة أو المشروع *</label>
                                <input type="text" id="companyName" class="form-input" placeholder="أدخل اسم الشركة أو المشروع">
                            </div>
                            <div>
                                <label class="form-label">نوع النشاط</label>
                                <select id="businessType" class="form-input">
                                    <option value="">اختر نوع النشاط</option>
                                    <option value="technology">تكنولوجيا</option>
                                    <option value="healthcare">رعاية صحية</option>
                                    <option value="education">تعليم</option>
                                    <option value="restaurant">مطعم</option>
                                    <option value="retail">تجارة التجزئة</option>
                                    <option value="construction">إنشاءات</option>
                                    <option value="automotive">سيارات</option>
                                    <option value="finance">مالية</option>
                                    <option value="fashion">أزياء</option>
                                    <option value="sports">رياضة</option>
                                    <option value="other">أخرى</option>
                                </select>
                            </div>
                            <div>
                                <label class="form-label">وصف المشروع</label>
                                <textarea id="projectDescription" rows="4" class="form-input" placeholder="اكتب وصفاً مختصراً عن مشروعك أو رؤيتك للتصميم"></textarea>
                            </div>
                        </div>
                    </div>
                    
                    <div class="flex flex-col md:flex-row gap-4">
                        <button onclick="proceedToBooking()" class="btn-primary flex-1 py-3">
                            <i class="fab fa-whatsapp ml-2"></i>
                            المتابعة للحجز عبر واتساب
                        </button>
                        <button onclick="requestQuote()" class="btn-secondary flex-1 py-3">
                            <i class="fas fa-calculator ml-2"></i>
                            طلب عرض سعر
                        </button>
                    </div>
                </div>
            `
        },
        motion: {
            title: 'خدمة الموشن جرافيك',
            content: `
                <div class="space-y-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-xl p-6">
                            <h4 class="text-xl font-bold text-white mb-4">نوع الفيديو</h4>
                            <div class="space-y-3">
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="videoType" value="promotional" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">فيديو ترويجي</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="videoType" value="explainer" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">فيديو توضيحي</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="videoType" value="intro" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">انترو وأوترو</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="videoType" value="social" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">محتوى سوشيال ميديا</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="bg-gradient-to-br from-green-900/30 to-blue-900/30 rounded-xl p-6">
                            <h4 class="text-xl font-bold text-white mb-4">مدة الفيديو</h4>
                            <div class="space-y-3">
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="videoDuration" value="15s" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">15 ثانية</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="videoDuration" value="30s" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">30 ثانية</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="videoDuration" value="60s" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">دقيقة واحدة</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="videoDuration" value="custom" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">مدة مخصصة</span>
                                </label>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-xl p-6">
                        <h4 class="text-xl font-bold text-white mb-4">تفاصيل المشروع</h4>
                        <div class="space-y-4">
                            <div>
                                <label class="form-label">عنوان المشروع *</label>
                                <input type="text" class="form-input" placeholder="أدخل عنوان الفيديو">
                            </div>
                            <div>
                                <label class="form-label">الرسالة المراد إيصالها</label>
                                <textarea rows="4" class="form-input" placeholder="ما هي الرسالة الأساسية التي تريد إيصالها من خلال الفيديو؟"></textarea>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="form-label">الجمهور المستهدف</label>
                                    <input type="text" class="form-input" placeholder="من هو جمهورك المستهدف؟">
                                </div>
                                <div>
                                    <label class="form-label">هل تحتاج تعليق صوتي؟</label>
                                    <select class="form-input">
                                        <option value="">اختر</option>
                                        <option value="male">صوت رجالي</option>
                                        <option value="female">صوت نسائي</option>
                                        <option value="none">بدون تعليق</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="flex flex-col md:flex-row gap-4">
                        <button onclick="proceedToBooking()" class="btn-primary flex-1 py-3">
                            <i class="fab fa-whatsapp ml-2"></i>
                            المتابعة للحجز عبر واتساب
                        </button>
                        <button onclick="requestQuote()" class="btn-secondary flex-1 py-3">
                            <i class="fas fa-calculator ml-2"></i>
                            طلب عرض سعر
                        </button>
                    </div>
                </div>
            `
        },
        voiceover: {
            title: 'خدمة التعليق الصوتي',
            content: `
                <div class="space-y-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="bg-gradient-to-br from-green-900/30 to-blue-900/30 rounded-xl p-6">
                            <h4 class="text-xl font-bold text-white mb-4">نوع الصوت</h4>
                            <div class="space-y-3">
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="voiceType" value="male" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">صوت رجالي</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="voiceType" value="female" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">صوت نسائي</span>
                                </label>
                            </div>
                            
                            <h5 class="text-lg font-semibold text-white mt-6 mb-3">طبيعة الصوت</h5>
                            <div class="space-y-2">
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="voiceStyle" value="professional" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">احترافي ورسمي</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="voiceStyle" value="friendly" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">ودود وحماسي</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="voiceStyle" value="calm" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">هادئ ومريح</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="voiceStyle" value="dramatic" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">دراماتيكي ومؤثر</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-xl p-6">
                            <h4 class="text-xl font-bold text-white mb-4">نوع المشروع</h4>
                            <div class="space-y-3">
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="projectType" value="commercial" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">إعلان تجاري</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="projectType" value="documentary" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">وثائقي</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="projectType" value="educational" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">تعليمي</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="projectType" value="audiobook" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">كتاب صوتي</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="projectType" value="presentation" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">عرض تقديمي</span>
                                </label>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl p-6">
                        <h4 class="text-xl font-bold text-white mb-4">النص المراد تسجيله</h4>
                        <div class="space-y-4">
                            <div>
                                <label class="form-label">النص كاملاً *</label>
                                <textarea rows="8" class="form-input" placeholder="الصق النص المراد تسجيله هنا..."></textarea>
                                <p class="text-sm text-gray-400 mt-2">عدد الكلمات سيؤثر على السعر والمدة الزمنية</p>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="form-label">اللغة</label>
                                    <select class="form-input">
                                        <option value="arabic">العربية</option>
                                        <option value="english">الإنجليزية</option>
                                        <option value="both">العربية والإنجليزية</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="form-label">اللهجة المطلوبة</label>
                                    <select class="form-input">
                                        <option value="standard">العربية الفصحى</option>
                                        <option value="egyptian">مصرية</option>
                                        <option value="gulf">خليجية</option>
                                        <option value="levantine">شامية</option>
                                        <option value="maghrebi">مغاربية</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="flex flex-col md:flex-row gap-4">
                        <button onclick="proceedToBooking()" class="btn-primary flex-1 py-3">
                            <i class="fab fa-whatsapp ml-2"></i>
                            المتابعة للحجز عبر واتساب
                        </button>
                        <button onclick="requestQuote()" class="btn-secondary flex-1 py-3">
                            <i class="fas fa-calculator ml-2"></i>
                            طلب عرض سعر
                        </button>
                    </div>
                </div>
            `
        },
        web: {
            title: 'خدمة تصميم المواقع',
            content: `
                <div class="space-y-6">
                    <div class="bg-gradient-to-r from-orange-900/30 to-red-900/30 rounded-xl p-6">
                        <h4 class="text-xl font-bold text-white mb-4">نوع الموقع المطلوب</h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div class="space-y-3">
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="websiteType" value="corporate" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">موقع شركة</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="websiteType" value="ecommerce" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">متجر إلكتروني</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="websiteType" value="portfolio" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">معرض أعمال</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="websiteType" value="blog" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">مدونة</span>
                                </label>
                            </div>
                            <div class="space-y-3">
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="websiteType" value="landing" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">صفحة هبوط</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="websiteType" value="restaurant" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">موقع مطعم</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="websiteType" value="medical" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">موقع طبي</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="websiteType" value="educational" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">موقع تعليمي</span>
                                </label>
                            </div>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-xl p-6">
                            <h4 class="text-xl font-bold text-white mb-4">الميزات المطلوبة</h4>
                            <div class="space-y-2">
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">تصميم متجاوب</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">نظام إدارة المحتوى</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">تحسين محركات البحث</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">تكامل وسائل التواصل</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">نظام حجز مواعيد</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">متعدد اللغات</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="bg-gradient-to-br from-green-900/30 to-blue-900/30 rounded-xl p-6">
                            <h4 class="text-xl font-bold text-white mb-4">عدد الصفحات</h4>
                            <div class="space-y-3">
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="pageCount" value="1-5" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">1-5 صفحات</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="pageCount" value="6-10" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">6-10 صفحات</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="pageCount" value="11-20" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">11-20 صفحة</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="pageCount" value="20+" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">أكثر من 20 صفحة</span>
                                </label>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-xl p-6">
                        <h4 class="text-xl font-bold text-white mb-4">تفاصيل المشروع</h4>
                        <div class="space-y-4">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="form-label">اسم الموقع *</label>
                                    <input type="text" class="form-input" placeholder="اسم الموقع أو الشركة">
                                </div>
                                <div>
                                    <label class="form-label">النطاق المطلوب</label>
                                    <input type="text" class="form-input" placeholder="example.com">
                                </div>
                            </div>
                            <div>
                                <label class="form-label">وصف المشروع والأهداف</label>
                                <textarea rows="4" class="form-input" placeholder="اكتب وصفاً مفصلاً عن المشروع وأهدافك من الموقع"></textarea>
                            </div>
                            <div>
                                <label class="form-label">مواقع مشابهة أو مصادر إلهام (اختياري)</label>
                                <textarea rows="2" class="form-input" placeholder="شارك روابط لمواقع تعجبك أو تريد شيئاً مشابهاً لها"></textarea>
                            </div>
                        </div>
                    </div>
                    
                    <div class="flex flex-col md:flex-row gap-4">
                        <button onclick="proceedToBooking()" class="btn-primary flex-1 py-3">
                            <i class="fab fa-whatsapp ml-2"></i>
                            المتابعة للحجز عبر واتساب
                        </button>
                        <button onclick="requestQuote()" class="btn-secondary flex-1 py-3">
                            <i class="fas fa-calculator ml-2"></i>
                            طلب عرض سعر
                        </button>
                    </div>
                </div>
            `
        },
        social: {
            title: 'خدمة إدارة السوشيال ميديا',
            content: `
                <div class="space-y-6">
                    <div class="bg-gradient-to-r from-pink-900/30 to-purple-900/30 rounded-xl p-6">
                        <h4 class="text-xl font-bold text-white mb-4">المنصات المطلوبة</h4>
                        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <label class="flex items-center cursor-pointer">
                                <input type="checkbox" class="ml-3 text-purple-600">
                                <i class="fab fa-facebook text-blue-500 ml-2"></i>
                                <span class="text-gray-300">Facebook</span>
                            </label>
                            <label class="flex items-center cursor-pointer">
                                <input type="checkbox" class="ml-3 text-purple-600">
                                <i class="fab fa-instagram text-pink-500 ml-2"></i>
                                <span class="text-gray-300">Instagram</span>
                            </label>
                            <label class="flex items-center cursor-pointer">
                                <input type="checkbox" class="ml-3 text-purple-600">
                                <i class="fab fa-twitter text-blue-400 ml-2"></i>
                                <span class="text-gray-300">Twitter</span>
                            </label>
                            <label class="flex items-center cursor-pointer">
                                <input type="checkbox" class="ml-3 text-purple-600">
                                <i class="fab fa-linkedin text-blue-600 ml-2"></i>
                                <span class="text-gray-300">LinkedIn</span>
                            </label>
                            <label class="flex items-center cursor-pointer">
                                <input type="checkbox" class="ml-3 text-purple-600">
                                <i class="fab fa-tiktok text-red-500 ml-2"></i>
                                <span class="text-gray-300">TikTok</span>
                            </label>
                            <label class="flex items-center cursor-pointer">
                                <input type="checkbox" class="ml-3 text-purple-600">
                                <i class="fab fa-youtube text-red-600 ml-2"></i>
                                <span class="text-gray-300">YouTube</span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-xl p-6">
                            <h4 class="text-xl font-bold text-white mb-4">نوع الخدمة</h4>
                            <div class="space-y-3">
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">إنشاء المحتوى</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">النشر والجدولة</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">الرد على التعليقات</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">الإعلانات المدفوعة</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">تحليل الأداء</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="bg-gradient-to-br from-green-900/30 to-blue-900/30 rounded-xl p-6">
                            <h4 class="text-xl font-bold text-white mb-4">عدد المنشورات</h4>
                            <div class="space-y-3">
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="postFrequency" value="daily" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">منشور يومي (30 شهرياً)</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="postFrequency" value="3times" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">3 مرات أسبوعياً (12 شهرياً)</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="postFrequency" value="2times" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">مرتين أسبوعياً (8 شهرياً)</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="postFrequency" value="weekly" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">مرة أسبوعياً (4 شهرياً)</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="postFrequency" value="custom" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">عدد مخصص</span>
                                </label>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-xl p-6">
                        <h4 class="text-xl font-bold text-white mb-4">تفاصيل العمل</h4>
                        <div class="space-y-4">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="form-label">نوع النشاط التجاري *</label>
                                    <input type="text" class="form-input" placeholder="مطعم، صالون، شركة تقنية...">
                                </div>
                                <div>
                                    <label class="form-label">الجمهور المستهدف</label>
                                    <input type="text" class="form-input" placeholder="الفئة العمرية والاهتمامات">
                                </div>
                            </div>
                            <div>
                                <label class="form-label">أهداف التسويق</label>
                                <textarea rows="3" class="form-input" placeholder="ما هي أهدافك من التسويق عبر وسائل التواصل الاجتماعي؟"></textarea>
                            </div>
                            <div>
                                <label class="form-label">نوع المحتوى المفضل</label>
                                <textarea rows="3" class="form-input" placeholder="صور المنتجات، نصائح، محتوى تفاعلي، قصص نجاح..."></textarea>
                            </div>
                        </div>
                    </div>
                    
                    <div class="flex flex-col md:flex-row gap-4">
                        <button onclick="proceedToBooking()" class="btn-primary flex-1 py-3">
                            <i class="fab fa-whatsapp ml-2"></i>
                            المتابعة للحجز عبر واتساب
                        </button>
                        <button onclick="requestQuote()" class="btn-secondary flex-1 py-3">
                            <i class="fas fa-calculator ml-2"></i>
                            طلب عرض سعر
                        </button>
                    </div>
                </div>
            `
        },
        printing: {
            title: 'خدمات الطباعة',
            content: `
                <div class="space-y-6">
                    <div class="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 rounded-xl p-6">
                        <h4 class="text-xl font-bold text-white mb-4">نوع المطبوعات</h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div class="space-y-3">
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">كروت أعمال</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">بروشورات</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">فلايرز</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">بوسترات</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">لافتات كبيرة</span>
                                </label>
                            </div>
                            <div class="space-y-3">
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">ستيكرز</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">طباعة على القماش</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">طباعة على المعادن</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">كتالوجات</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">مجلات</span>
                                </label>
                            </div>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-xl p-6">
                            <h4 class="text-xl font-bold text-white mb-4">الكمية المطلوبة</h4>
                            <div class="space-y-3">
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="quantity" value="1-100" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">1-100 قطعة</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="quantity" value="100-500" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">100-500 قطعة</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="quantity" value="500-1000" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">500-1000 قطعة</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="quantity" value="1000+" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">أكثر من 1000</span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" name="quantity" value="custom" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">كمية مخصصة</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="bg-gradient-to-br from-green-900/30 to-blue-900/30 rounded-xl p-6">
                            <h4 class="text-xl font-bold text-white mb-4">خيارات الطباعة</h4>
                            <div class="space-y-3">
                                <div>
                                    <label class="form-label">نوع الورق</label>
                                    <select class="form-input">
                                        <option value="">اختر نوع الورق</option>
                                        <option value="matt">مطفي</option>
                                        <option value="glossy">لامع</option>
                                        <option value="semi-matt">نصف مطفي</option>
                                        <option value="cardboard">كرتون مقوى</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="form-label">سمك الورق</label>
                                    <select class="form-input">
                                        <option value="">اختر السمك</option>
                                        <option value="250gsm">250 جرام</option>
                                        <option value="300gsm">300 جرام</option>
                                        <option value="350gsm">350 جرام</option>
                                        <option value="400gsm">400 جرام</option>
                                    </select>
                                </div>
                                <div class="flex items-center">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">تشطيب لامع (UV)</span>
                                </div>
                                <div class="flex items-center">
                                    <input type="checkbox" class="ml-3 text-purple-600">
                                    <span class="text-gray-300">تجليد</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-xl p-6">
                        <h4 class="text-xl font-bold text-white mb-4">تفاصيل الطلب</h4>
                        <div class="space-y-4">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="form-label">الأبعاد المطلوبة</label>
                                    <input type="text" class="form-input" placeholder="مثال: A4, A5, 10x15 سم">
                                </div>
                                <div>
                                    <label class="form-label">موعد التسليم المطلوب</label>
                                    <input type="date" class="form-input">
                                </div>
                            </div>
                            <div>
                                <label class="form-label">تفاصيل إضافية</label>
                                <textarea rows="3" class="form-input" placeholder="أي تفاصيل أو متطلبات خاصة للطباعة"></textarea>
                            </div>
                            <div class="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4">
                                <p class="text-yellow-300 text-sm">
                                    <i class="fas fa-info-circle ml-2"></i>
                                    سيتم إرسال ملف التصميم للمراجعة قبل الطباعة للتأكد من الجودة
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="flex flex-col md:flex-row gap-4">
                        <button onclick="proceedToBooking()" class="btn-primary flex-1 py-3">
                            <i class="fab fa-whatsapp ml-2"></i>
                            المتابعة للحجز عبر واتساب
                        </button>
                        <button onclick="requestQuote()" class="btn-secondary flex-1 py-3">
                            <i class="fas fa-calculator ml-2"></i>
                            طلب عرض سعر
                        </button>
                    </div>
                </div>
            `
        }
    };
    
    return services[serviceType] || {
        title: 'خدمة غير متوفرة',
        content: '<p class="text-gray-300">عذراً، هذه الخدمة غير متوفرة حالياً.</p>'
    };
}

// Color Picker Functions
function initializeColorPicker() {
    const colorPalette = document.getElementById('colorPalette');
    if (!colorPalette) return;
    
    const colors = [
        '#8B5CF6', '#EC4899', '#3B82F6', '#10B981', '#F59E0B', '#EF4444',
        '#8B5A2B', '#065F46', '#1E3A8A', '#7C2D12', '#4C1D95', '#BE123C',
        '#000000', '#FFFFFF', '#6B7280', '#D1D5DB', '#F3F4F6', '#111827',
        '#FEE2E2', '#DBEAFE', '#D1FAE5', '#FEF3C7', '#E0E7FF', '#FCE7F3'
    ];
    
    colorPalette.innerHTML = colors.map(color => 
        `<div class="color-option" style="background-color: ${color}" onclick="selectColor('${color}')" data-color="${color}"></div>`
    ).join('');
}

function selectColor(color) {
    const colorOption = document.querySelector(`.color-option[data-color="${color}"]`);
    
    if (selectedColors.includes(color)) {
        // Remove color
        selectedColors = selectedColors.filter(c => c !== color);
        colorOption.classList.remove('selected');
    } else {
        // Add color (limit to 5 colors)
        if (selectedColors.length < 5) {
            selectedColors.push(color);
            colorOption.classList.add('selected');
        } else {
            alert('يمكنك اختيار 5 ألوان كحد أقصى');
        }
    }
    
    updateSelectedColorsDisplay();
}

function updateSelectedColorsDisplay() {
    const selectedColorsText = document.getElementById('selectedColorsText');
    if (selectedColorsText) {
        if (selectedColors.length === 0) {
            selectedColorsText.textContent = 'لم يتم اختيار ألوان بعد';
        } else {
            selectedColorsText.innerHTML = selectedColors.map(color => 
                `<span class="inline-block w-6 h-6 rounded-full mr-2" style="background-color: ${color}"></span>`
            ).join('') + ` (${selectedColors.length} ألوان مختارة)`;
        }
    }
}

// Logo Type Selector Functions
function initializeLogoTypeSelector() {
    const logoTypeSelector = document.getElementById('logoTypeSelector');
    if (!logoTypeSelector) return;
    
    const logoTypes = [
        {
            id: 'text',
            name: 'شعار نصي',
            icon: 'fas fa-font',
            description: 'شعار يعتمد على النص والخطوط'
        },
        {
            id: 'symbol',
            name: 'شعار رمزي',
            icon: 'fas fa-shapes',
            description: 'شعار يحتوي على رمز أو أيقونة'
        },
        {
            id: 'combination',
            name: 'شعار مركب',
            icon: 'fas fa-layer-group',
            description: 'مزيج من النص والرمز'
        },
        {
            id: 'emblem',
            name: 'شعار ناطق',
            icon: 'fas fa-certificate',
            description: 'شعار تقليدي مع تفاصيل معقدة'
        }
    ];
    
    logoTypeSelector.innerHTML = logoTypes.map(type => 
        `<div class="logo-type-card" onclick="selectLogoType('${type.id}')" data-type="${type.id}">
            <i class="${type.icon} logo-type-icon"></i>
            <h5 class="text-lg font-semibold text-white mb-2">${type.name}</h5>
            <p class="text-gray-300 text-sm">${type.description}</p>
        </div>`
    ).join('');
}

function selectLogoType(type) {
    // Remove previous selection
    document.querySelectorAll('.logo-type-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selection to clicked card
    const selectedCard = document.querySelector(`.logo-type-card[data-type="${type}"]`);
    selectedCard.classList.add('selected');
    
    selectedLogoType = type;
}

// Booking Functions
function proceedToBooking() {
    let message = `مرحباً، أرغب في طلب خدمة ${getServiceName(currentServiceType)}`;
    
    // Add color selection if available
    if (selectedColors.length > 0) {
        message += `\n\nالألوان المختارة: ${selectedColors.join(', ')}`;
    }
    
    // Add logo type if selected
    if (selectedLogoType) {
        message += `\n\nنوع الشعار: ${getLogoTypeName(selectedLogoType)}`;
    }
    
    // Add form data
    const formData = collectFormData();
    if (formData) {
        message += `\n\nتفاصيل إضافية:\n${formData}`;
    }
    
    const whatsappUrl = `https://wa.me/201002529189?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    // Close modal
    closeServiceModal();
}

function requestQuote() {
    let subject = `طلب عرض سعر - ${getServiceName(currentServiceType)}`;
    let body = `مرحباً،\n\nأرغب في الحصول على عرض سعر لخدمة ${getServiceName(currentServiceType)}`;
    
    // Add selections and form data
    if (selectedColors.length > 0) {
        body += `\n\nالألوان المختارة: ${selectedColors.join(', ')}`;
    }
    
    if (selectedLogoType) {
        body += `\n\nنوع الشعار: ${getLogoTypeName(selectedLogoType)}`;
    }
    
    const formData = collectFormData();
    if (formData) {
        body += `\n\nتفاصيل إضافية:\n${formData}`;
    }
    
    body += `\n\nأرجو التواصل معي لمناقشة التفاصيل والأسعار.\n\nشكراً لكم.`;
    
    const emailUrl = `mailto:designercreativity50@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = emailUrl;
    
    // Close modal
    closeServiceModal();
}

function getServiceName(serviceType) {
    const names = {
        graphic: 'التصميم الجرافيكي',
        motion: 'الموشن جرافيك',
        voiceover: 'التعليق الصوتي',
        web: 'تصميم المواقع',
        social: 'إدارة السوشيال ميديا',
        printing: 'خدمات الطباعة'
    };
    return names[serviceType] || 'خدمة غير محددة';
}

function getLogoTypeName(logoType) {
    const names = {
        text: 'شعار نصي',
        symbol: 'شعار رمزي',
        combination: 'شعار مركب',
        emblem: 'شعار ناطق'
    };
    return names[logoType] || 'غير محدد';
}

function collectFormData() {
    const inputs = document.querySelectorAll('#serviceModal input, #serviceModal select, #serviceModal textarea');
    let data = '';
    
    inputs.forEach(input => {
        if (input.type === 'radio' || input.type === 'checkbox') {
            if (input.checked && input.value) {
                const label = input.closest('label')?.textContent?.trim() || input.name;
                data += `${label}: ${input.value}\n`;
            }
        } else if (input.value) {
            const label = input.closest('div')?.querySelector('label')?.textContent?.trim() || input.name;
            data += `${label}: ${input.value}\n`;
        }
    });
    
    return data;
}

// Payment Options Function
function showPaymentOptions() {
    const paymentInfo = `
        <div class="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 class="text-2xl font-bold text-white mb-6 text-center">خيارات الدفع</h3>
            
            <div class="space-y-6">
                <div class="bg-gradient-to-r from-green-900/30 to-blue-900/30 rounded-xl p-6 border border-white/10">
                    <div class="flex items-center mb-4">
                        <i class="fas fa-university text-2xl text-blue-400 ml-4"></i>
                        <div>
                            <h4 class="text-xl font-semibold text-white">البنك الأهلي المصري</h4>
                            <p class="text-gray-300">حساب جاري</p>
                        </div>
                    </div>
                    <div class="bg-black/20 rounded-lg p-4">
                        <p class="text-lg text-white font-mono">5225001873203500013</p>
                    </div>
                </div>
                
                <div class="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl p-6 border border-white/10">
                    <div class="flex items-center mb-4">
                        <i class="fas fa-globe text-2xl text-purple-400 ml-4"></i>
                        <div>
                            <h4 class="text-xl font-semibold text-white">IBAN للتحويلات الدولية</h4>
                            <p class="text-gray-300">للعملاء خارج مصر</p>
                        </div>
                    </div>
                    <div class="bg-black/20 rounded-lg p-4">
                        <p class="text-lg text-white font-mono break-all">EG630003052250018732035000130</p>
                    </div>
                </div>
                
                <div class="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 rounded-xl p-6 border border-white/10">
                    <div class="flex items-center mb-4">
                        <i class="fas fa-credit-card text-2xl text-yellow-400 ml-4"></i>
                        <div>
                            <h4 class="text-xl font-semibold text-white">الدفع الإلكتروني</h4>
                            <p class="text-gray-300">فودافون كاش وخيارات أخرى</p>
                        </div>
                    </div>
                    <p class="text-gray-300">يرجى التواصل معنا لتفعيل خيارات الدفع الإلكتروني المختلفة</p>
                </div>
            </div>
            
            <div class="mt-6 text-center">
                <p class="text-gray-400 text-sm">بعد إتمام التحويل، يرجى إرسال صورة الإيصال عبر واتساب للتأكيد</p>
            </div>
        </div>
    `;
    
    // Create and show modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <button onclick="this.parentElement.parentElement.remove()" class="absolute top-4 right-4 z-10 text-gray-400 hover:text-white text-2xl bg-black/50 rounded-full w-10 h-10 flex items-center justify-center">
                <i class="fas fa-times"></i>
            </button>
            ${paymentInfo}
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Remove modal when clicked outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
            document.body.style.overflow = 'auto';
        }
    });
}

// Contact Form Functions
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // Create email subject and body
    const subject = `استفسار من الموقع - ${data.service ? getServiceName(data.service) : 'عام'}`;
    const body = `
اسم العميل: ${data.name}
الهاتف: ${data.phone}
البريد الإلكتروني: ${data.email}
نوع الخدمة: ${data.service ? getServiceName(data.service) : 'غير محدد'}

تفاصيل المشروع:
${data.message}

تم الإرسال من موقع Designer Creativity
    `.trim();
    
    // Send via email
    const emailUrl = `mailto:designercreativity50@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = emailUrl;
    
    // Also create WhatsApp message
    const whatsappMessage = `
مرحباً، أرسلت استفساراً عبر موقعكم:

الاسم: ${data.name}
الهاتف: ${data.phone}
البريد الإلكتروني: ${data.email}
الخدمة المطلوبة: ${data.service ? getServiceName(data.service) : 'غير محدد'}

التفاصيل: ${data.message}
    `.trim();
    
    // Show success message with options
    showSuccessMessage(whatsappMessage);
    
    // Reset form
    e.target.reset();
}

function showSuccessMessage(whatsappMessage) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-gradient-to-br from-green-900/50 to-blue-900/50 backdrop-blur-sm rounded-2xl p-8 max-w-md w-full border border-white/10">
            <div class="text-center">
                <div class="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i class="fas fa-check text-2xl text-white"></i>
                </div>
                <h3 class="text-2xl font-bold text-white mb-4">تم الإرسال بنجاح!</h3>
                <p class="text-gray-300 mb-6">تم إرسال رسالتك بنجاح. سنتواصل معك في أقرب وقت ممكن.</p>
                
                <div class="space-y-3">
                    <a href="https://wa.me/201002529189?text=${encodeURIComponent(whatsappMessage)}" target="_blank" class="btn-whatsapp w-full py-3 block text-center">
                        <i class="fab fa-whatsapp ml-2"></i>
                        إرسال عبر واتساب أيضاً
                    </a>
                    <button onclick="this.closest('.fixed').remove(); document.body.style.overflow='auto';" class="btn-secondary w-full py-3">
                        إغلاق
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Auto remove after 10 seconds
    setTimeout(() => {
        if (modal.parentElement) {
            modal.remove();
            document.body.style.overflow = 'auto';
        }
    }, 10000);
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.service-card, .portfolio-item, .stat-item').forEach(el => {
        observer.observe(el);
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Error Handling
window.addEventListener('error', function(e) {
    console.warn('JavaScript Error:', e.error);
});

// Page Visibility API for music control
document.addEventListener('visibilitychange', function() {
    const backgroundMusic = document.getElementById('backgroundMusic');
    if (backgroundMusic && isPlaying) {
        if (document.hidden) {
            backgroundMusic.pause();
        } else {
            backgroundMusic.play().catch(() => {
                // Ignore autoplay restrictions
            });
        }
    }
});

// Keyboard accessibility
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('serviceModal');
        if (modal && !modal.classList.contains('hidden')) {
            closeServiceModal();
        }
        
        // Close any custom modals
        const customModals = document.querySelectorAll('.fixed.inset-0.bg-black\\/80');
        customModals.forEach(modal => modal.remove());
        document.body.style.overflow = 'auto';
    }
});

console.log('Designer Creativity - Website initialized successfully!');