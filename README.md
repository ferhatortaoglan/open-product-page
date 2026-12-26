# Open Product Page

A free, open-source Shopify product page for small online stores. No app and no monthly fee.

**Status:** first version (0.1.0). Try it on a copy of your theme before you use it on a live store.

## Features

- Product images, variants, quantity and add to cart
- Sale price next to the old price
- WhatsApp order button with the product, variant and quantity already in the message
- Benefits, customer reviews, and questions and answers
- All texts and button colors can be changed in the theme editor
- No external libraries

## Install

1. In Shopify admin, open **Online Store > Themes**. Duplicate your theme and work on the copy.
2. On the copy, open **Edit code**.
3. Add these three files with the same names and folders:
   - `sections/open-product-page.liquid`
   - `assets/open-product-page.js`
   - `templates/product.open.json`
4. Open a product in Shopify admin and choose the **open** theme template.
5. Preview the page, then set your texts and WhatsApp number in the theme editor.

Your theme must support Online Store 2.0 (JSON templates).

## Limits

- Images only. Product videos and 3D models are not shown.
- No subscriptions (selling plans) or express checkout buttons yet.
- For products with more than 250 variants, not every variant can be selected.

## Türkçe kurulum

1. Shopify panelinde **Online Mağaza > Temalar** bölümünü aç, temanı kopyala ve kopyada çalış.
2. Kopyada **Kodu düzenle** seçeneğine gir.
3. Yukarıdaki üç dosyayı aynı klasör ve adlarla ekle.
4. Bir ürünü aç ve tema şablonu olarak **open** seç.
5. Sayfayı önizle, metinleri ve WhatsApp numaranı tema düzenleyiciden ayarla.

## Contributing

Bug reports and pull requests are welcome. Please say which theme you use and how to repeat the problem.

## License

MIT
