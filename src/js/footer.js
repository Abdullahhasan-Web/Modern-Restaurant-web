export const footerHTML = `
<footer class="bg-secondary pt-20 pb-10 border-t border-white/5">
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <!-- Brand -->
        <div class="space-y-6">
            <a href="index.html" class="flex items-center gap-2">
                <div class="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <i data-lucide="utensils-cross" class="text-white w-6 h-6"></i>
                </div>
                <span class="text-2xl font-heading font-bold tracking-wider text-white">LUXE<span class="text-primary">DINE</span></span>
            </a>
            <p class="text-text/70 leading-relaxed">
                Experience the finest culinary journey with our premium dining and world-class chefs. Luxury in every bite.
            </p>
            <div class="flex items-center gap-4">
                <a href="#" class="w-10 h-10 glass flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                    <i data-lucide="facebook" class="w-5 h-5"></i>
                </a>
                <a href="#" class="w-10 h-10 glass flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                    <i data-lucide="instagram" class="w-5 h-5"></i>
                </a>
                <a href="#" class="w-10 h-10 glass flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                    <i data-lucide="twitter" class="w-5 h-5"></i>
                </a>
            </div>
        </div>

        <!-- Quick Links -->
        <div>
            <h4 class="text-lg font-heading font-bold text-white mb-6">Quick Links</h4>
            <ul class="space-y-4">
                <li><a href="index.html" class="text-text/70 hover:text-primary transition-colors">Home</a></li>
                <li><a href="src/pages/menu.html" class="text-text/70 hover:text-primary transition-colors">Menu</a></li>
                <li><a href="src/pages/about.html" class="text-text/70 hover:text-primary transition-colors">About Us</a></li>
                <li><a href="src/pages/reservation.html" class="text-text/70 hover:text-primary transition-colors">Reservation</a></li>
            </ul>
        </div>

        <!-- Opening Hours -->
        <div>
            <h4 class="text-lg font-heading font-bold text-white mb-6">Opening Hours</h4>
            <ul class="space-y-4 text-text/70">
                <li class="flex justify-between"><span>Mon - Fri:</span> <span>09:00 - 22:00</span></li>
                <li class="flex justify-between"><span>Saturday:</span> <span>10:00 - 23:00</span></li>
                <li class="flex justify-between"><span>Sunday:</span> <span>Close</span></li>
            </ul>
        </div>

        <!-- Newsletter -->
        <div>
            <h4 class="text-lg font-heading font-bold text-white mb-6">Newsletter</h4>
            <p class="text-text/70 mb-4">Subscribe for latest updates & offers.</p>
            <form class="space-y-3">
                <input type="email" placeholder="Email Address" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary">
                <button class="btn-primary w-full">Subscribe</button>
            </form>
        </div>
    </div>
    <div class="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text/50">
        <p>&copy; 2026 Luxe Dine. All rights reserved.</p>
        <div class="flex gap-6">
            <a href="#" class="hover:text-primary">Privacy Policy</a>
            <a href="#" class="hover:text-primary">Terms of Service</a>
        </div>
    </div>
</footer>
`;
