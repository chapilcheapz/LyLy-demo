document.addEventListener('DOMContentLoaded', () => {
    console.log('Suppliers JS loaded');

    const regionButtons = document.querySelectorAll('.region-btn');
    const storeCards = document.querySelectorAll('.store-card');
    const storeCountText = document.getElementById('storeCount');
    const tooltip = document.getElementById('province-tooltip'); // Get tooltip element

    // Filter functionality
    const filterStores = (region) => {
        let count = 0;
        storeCards.forEach(card => {
            const cardRegion = card.getAttribute('data-region');
            if (region === 'all' || cardRegion === region) {
                card.style.display = 'block';
                count++;
            } else {
                card.style.display = 'none';
            }
        });

        // Update count text
        if (storeCountText) {
            storeCountText.textContent = `Hiển thị ${count} cửa hàng`;
        }

        // Update region buttons state
        regionButtons.forEach(btn => {
            if (btn.getAttribute('data-region') === region) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    };

    // Region button click events
    regionButtons.forEach(button => {
        button.addEventListener('click', () => {
            const region = button.getAttribute('data-region');
            filterStores(region);

            // Reset active province when filtering by button
            const activeProvinces = document.querySelectorAll('.province.active');
            activeProvinces.forEach(p => p.classList.remove('active'));
        });
    });

    // Handle map interactions for INLINE SVG
    const svgElement = document.querySelector('.map-wrapper svg');
    if (svgElement) {
        console.log('SVG found');
        // Use event delegation for better performance and reliability
        svgElement.addEventListener('mouseover', function (e) {
            const target = e.target.closest('.province');
            if (target) {
                const provinceId = target.getAttribute('data-p') || '';
                // Format name: dak-lak -> Dak Lak
                const provinceName = provinceId.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

                if (tooltip) {
                    tooltip.textContent = provinceName;
                    tooltip.classList.add('visible');
                }

                // Highlight effect (optional if CSS hover isn't enough)
                target.style.opacity = '0.9';
            }
        });

        svgElement.addEventListener('mouseout', function (e) {
            const target = e.target.closest('.province');
            if (target) {
                if (tooltip) {
                    tooltip.classList.remove('visible');
                }
                target.style.opacity = ''; // Reset opacity
            }
        });

        svgElement.addEventListener('click', function (e) {
            const target = e.target.closest('.province');
            if (target) {
                const provinceId = target.getAttribute('data-p') || '';
                let targetRegion = 'all';

                // Simple mapping
                const north = [
                    'ha-noi', 'lang-son', 'cao-bang', 'thai-nguyen', 'tuyen-quang',
                    'lao-cai', 'bac-ninh', 'phu-tho', 'ha-giang', 'lai-chau',
                    'dien-bien', 'son-la', 'hoa-binh', 'hai-phong', 'hai-duong',
                    'hung-yen', 'vinh-phuc', 'bac-giang', 'quang-ninh', 'thai-binh',
                    'nam-dinh', 'ninh-binh', 'ha-nam', 'yen-bai'
                ];

                const central = [
                    'thanh-hoa', 'nghe-an', 'ha-tinh', 'quang-tri', 'thua-thien-hue',
                    'da-nang', 'quang-binh', 'quang-nam', 'quang-ngai', 'binh-dinh',
                    'phu-yen', 'khanh-hoa', 'ninh-thuan', 'binh-thuan'
                ];

                const highland = ['dak-lak', 'lam-dong', 'kon-tum', 'gia-lai', 'dak-nong'];

                const south = [
                    'ho-chi-minh', 'vinh-long', 'can-tho', 'an-giang', 'dong-nai',
                    'binh-duong', 'ba-ria-vung-tau', 'long-an', 'tien-giang', 'ben-tre',
                    'tra-vinh', 'dong-thap', 'kién-giang', 'hau-giang', 'soc-trang',
                    'bac-lieu', 'ca-mau', 'binh-phuoc', 'tay-ninh'
                ];

                if (north.includes(provinceId)) targetRegion = 'mien-bac';
                else if (central.includes(provinceId)) targetRegion = 'mien-trung';
                else if (highland.includes(provinceId)) targetRegion = 'tay-nguyen';
                else if (south.includes(provinceId)) targetRegion = 'mien-nam';

                filterStores(targetRegion);

                // Remove active class from all provinces
                const allProvinces = svgElement.querySelectorAll('.province');
                allProvinces.forEach(p => p.classList.remove('active'));

                // Add active class to clicked province
                target.classList.add('active');

                if (window.innerWidth < 992) {
                    const storeSection = document.querySelector('.stores-column');
                    if (storeSection) {
                        storeSection.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            }
        });
    } else {
        console.error('SVG not found in .map-wrapper');
    }
});
