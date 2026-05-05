// admin-sidebar.js
function injectSidebar() {
    const sidebarHTML = `
    <!-- MOBILE OVERLAY -->
    <div id="sidebarOverlay" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] hidden transition-opacity duration-300"></div>

    <!-- SIDEBAR -->
    <aside id="mainSidebar" class="w-72 bg-white border-r border-gray-100 flex flex-col h-screen fixed md:sticky top-0 z-[70] transition-transform duration-300 -translate-x-full md:translate-x-0 shadow-2xl md:shadow-none">
        
        <!-- Logo Section -->
        <div class="p-8 flex flex-col items-center justify-center">
            <img src="logo.png" alt="Gran Para Logo" class="w-24 h-24 object-contain mb-4">
            <div class="text-center">
                <h1 class="font-luxury text-xl font-bold text-gray-800 leading-tight">Gran Para Salé</h1>
                <p class="text-[9px] uppercase tracking-[0.2em] text-[#c5a059] font-bold mt-1">PURE ÉLÉGANCE</p>
            </div>
        </div>
        
        <!-- Navigation Links -->
        <nav class="flex-1 px-4 space-y-1 overflow-y-auto no-scrollbar">
            <a href="admin-dashboard.html" id="nav-dashboard" class="nav-item flex items-center gap-4 px-4 py-4 rounded-2xl text-gray-400 hover:bg-gray-50 transition-all font-medium group">
                <i data-lucide="layout-grid" class="w-6 h-6 group-hover:scale-110 transition"></i>
                <span class="text-sm">Tableau de Bord</span>
            </a>
            
            <a href="admin-reservations.html" id="nav-reservations" class="nav-item flex items-center gap-4 px-4 py-4 rounded-2xl text-gray-400 hover:bg-gray-50 transition-all font-medium group">
                <i data-lucide="calendar" class="w-6 h-6 group-hover:scale-110 transition"></i>
                <span class="text-sm">Réservations</span>
            </a>

            <a href="admin-clients.html" id="nav-clients" class="nav-item flex items-center gap-4 px-4 py-4 rounded-2xl text-gray-400 hover:bg-gray-50 transition-all font-medium group">
                <i data-lucide="users" class="w-6 h-6 group-hover:scale-110 transition"></i>
                <span class="text-sm">Clients</span>
            </a>

            <a href="admin-statistiques.html" id="nav-stats" class="nav-item flex items-center gap-4 px-4 py-4 rounded-2xl text-gray-400 hover:bg-gray-50 transition-all font-medium group">
                <i data-lucide="bar-chart-3" class="w-6 h-6 group-hover:scale-110 transition"></i>
                <span class="text-sm">Statistiques</span>
            </a>

            <a href="admin-personnel.html" id="nav-staff" class="nav-item flex items-center gap-4 px-4 py-4 rounded-2xl text-gray-400 hover:bg-gray-50 transition-all font-medium group">
                <i data-lucide="user-round" class="w-6 h-6 group-hover:scale-110 transition"></i>
                <span class="text-sm">Personnel</span>
            </a>

            <!-- NEW WHATSAPP LINK -->
            <a href="admin-whatsapp.html" id="nav-whatsapp" class="nav-item flex items-center gap-4 px-4 py-4 rounded-2xl text-gray-400 hover:bg-gray-50 transition-all font-medium group">
                <i data-lucide="message-circle" class="w-6 h-6 group-hover:scale-110 transition"></i>
                <span class="text-sm">WhatsApp</span>
            </a>
        </nav>

        <!-- Profile Footer -->
        <div class="p-6 border-t border-gray-50 flex items-center justify-between bg-white mt-auto">
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-[#f4f1ea] rounded-full flex items-center justify-center text-[#c5a059] font-bold text-sm">AU</div>
                <div>
                    <p class="text-sm font-bold text-gray-800">Admin User</p>
                    <p class="text-[11px] text-gray-400 font-medium">Administrateur</p>
                </div>
            </div>
            <a href="admin-login.html" class="text-gray-300 hover:text-red-500 transition-colors">
                <i data-lucide="log-out" class="w-5 h-5"></i>
            </a>
        </div>
    </aside>
    `;

    // 2. Inject
    document.body.insertAdjacentHTML('afterbegin', sidebarHTML);

    // 3. Burger
    const header = document.querySelector('header');
    if (header) {
        const burgerBtnHTML = `<button onclick="toggleSidebar()" class="md:hidden mr-4 p-2 bg-gray-50 rounded-xl text-gray-800 hover:bg-gray-100 transition-all active:scale-95"><i data-lucide="menu" class="w-6 h-6"></i></button>`;
        header.insertAdjacentHTML('afterbegin', burgerBtnHTML);
    }

    // 4. Highlight
    const currentPage = window.location.pathname.split("/").pop();
    const links = {
        'admin-dashboard.html': 'nav-dashboard',
        'admin-reservations.html': 'nav-reservations',
        'admin-clients.html': 'nav-clients',
        'admin-statistiques.html': 'nav-stats',
        'admin-personnel.html': 'nav-staff',
        'admin-whatsapp.html': 'nav-whatsapp' // Active state for WhatsApp
    };

    const activeId = links[currentPage];
    if (activeId) {
        const el = document.getElementById(activeId);
        if(el) {
            el.classList.remove('text-gray-400', 'hover:bg-gray-50');
            el.classList.add('bg-[#fcfaf7]', 'text-[#c5a059]', 'shadow-sm');
        }
    }

    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function toggleSidebar() {
    const sidebar = document.getElementById('mainSidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const isOpen = !sidebar.classList.contains('-translate-x-full');
    sidebar.classList.toggle('-translate-x-full', isOpen);
    overlay.classList.toggle('hidden', isOpen);
}

document.addEventListener('click', (e) => {
    const overlay = document.getElementById('sidebarOverlay');
    if (e.target === overlay) toggleSidebar();
});

document.addEventListener('DOMContentLoaded', injectSidebar);