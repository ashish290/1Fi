const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const cloudinary = require('../src/config/cloudinary');
const sequelize = require('../src/config/database');
const { Product, Variant, VariantImage, EmiPlan, ProductSpecification } = require('../src/models');

const uploadToCloudinary = async (filePath, folder = 'smartphones') => {
    try {
        if (!fs.existsSync(filePath)) {
            console.log(`   ⚠️  File not found: ${filePath} — using placeholder`);
            return null;
        }

        const result = await cloudinary.uploader.upload(filePath, {
            folder,
            resource_type: 'image',
            transformation: [
                { width: 800, height: 800, crop: 'limit', quality: 'auto' },
            ],
        });

        console.log(`   ☁️  Uploaded: ${path.basename(filePath)} → ${result.secure_url}`);
        return result.secure_url;
    } catch (error) {
        console.error(`   ❌ Upload failed for ${filePath}:`, error.message);
        return null;
    }
};


const uploadVariantImages = async (variantId, folderPath, altPrefix) => {
    const PLACEHOLDER = 'https://res.cloudinary.com/demo/image/upload/v1/smartphones/placeholder.jpg';

    if (fs.existsSync(folderPath)) {
        const files = fs.readdirSync(folderPath)
            .filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f))
            .sort();

        if (files.length > 0) {
            console.log(`   📂 Found ${files.length} images in ${path.basename(folderPath)}/`);

            for (let i = 0; i < files.length; i++) {
                const filePath = path.join(folderPath, files[i]);
                const url = await uploadToCloudinary(filePath);

                await VariantImage.create({
                    variant_id: variantId,
                    image_url: url || PLACEHOLDER,
                    alt_text: `${altPrefix} - ${files[i].replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ')}`,
                    display_order: i + 1,
                });
            }
            return;
        }
    }

    // No local images found — use placeholder URLs
    console.log(`   📂 No local images found for ${path.basename(folderPath)}/ — using placeholders`);
    const views = ['Front View', 'Back View', 'Side View', 'Camera Detail'];
    for (let i = 0; i < views.length; i++) {
        await VariantImage.create({
            variant_id: variantId,
            image_url: PLACEHOLDER,
            alt_text: `${altPrefix} - ${views[i]}`,
            display_order: i + 1,
        });
    }
};

const IMAGES_DIR = path.resolve(__dirname, '..', 'assets', 'images');

const seedData = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Database connected.');

        await sequelize.sync({ force: true });
        console.log('✅ Tables created.');

        // ==========================================
        // PRODUCT 1: Apple iPhone 17 Pro
        // ==========================================
        console.log('\n📱 Creating iPhone 17 Pro...');
        const iphone = await Product.create({
            name: 'Apple iPhone 17 Pro',
            slug: 'iphone-17-pro',
            description: 'The iPhone 17 Pro features an aerospace-grade titanium design, A19 Pro chip, 48MP Fusion camera system with 4 optical-quality lenses, and a stunning 6.3-inch Super Retina XDR display with ProMotion technology.',
            seller_name: 'Balaji Infocom',
            shipping_dispatch_time: 'Dispatch in less than 48 hours',
            shipping_delivery_time: 'Delivery in 3-7 working days after dispatch',
            downpayment: 19,
        });

        // iPhone Specifications
        await ProductSpecification.bulkCreate([
            { product_id: iphone.id, spec_key: 'Storage', spec_value: '256 GB / 512 GB', display_order: 1 },
            { product_id: iphone.id, spec_key: 'Color', spec_value: 'Silver, Desert Titanium', display_order: 2 },
            { product_id: iphone.id, spec_key: 'Front Camera', spec_value: '18MP', display_order: 3 },
            { product_id: iphone.id, spec_key: 'Front Camera Features', spec_value: '18MP front cam with autofocus, Center Stage, Night mode, HDR 5, portraits, Animoji, 4K stabilized video, spatial audio, and dual capture features.', display_order: 4 },
            { product_id: iphone.id, spec_key: 'Rear Camera', spec_value: '48MP + 48MP + 48MP', display_order: 5 },
            { product_id: iphone.id, spec_key: 'Rear Camera Features', spec_value: '48MP Fusion system with 4 lenses, 8x zoom, up to 40x digital, ProRAW, Night mode, Smart HDR 5, macro, spatial photos, and advanced stabilization.', display_order: 6 },
            { product_id: iphone.id, spec_key: 'Screen Size', spec_value: '6.3 inch', display_order: 7 },
            { product_id: iphone.id, spec_key: 'Screen Resolution', spec_value: '2622 x 1206 Pixels', display_order: 8 },
            { product_id: iphone.id, spec_key: 'Screen Type', spec_value: 'Super Retina XDR Display', display_order: 9 },
            { product_id: iphone.id, spec_key: 'Processor', spec_value: 'A19 Chip, 6 Core Processor', display_order: 10 },
            { product_id: iphone.id, spec_key: 'Core', spec_value: 'Hexa Core', display_order: 11 },
            { product_id: iphone.id, spec_key: 'Operating System', spec_value: 'iOS 26', display_order: 12 },
            { product_id: iphone.id, spec_key: 'SIM Type', spec_value: 'Dual Sim', display_order: 13 },
            { product_id: iphone.id, spec_key: 'Package', spec_value: 'Handset, USB C Charge Cable (1m), Documentation', display_order: 14 },
        ]);
        console.log('   📋 iPhone specs added.');

        // Variant 1: Silver 256GB
        const iphoneSilver256 = await Variant.create({
            product_id: iphone.id, color: 'Silver', storage: '256 GB', mrp: 134900, price: 127400,
        });
        await uploadVariantImages(
            iphoneSilver256.id,
            path.join(IMAGES_DIR, 'iphone17pro-silver'),
            'iPhone 17 Pro Silver'
        );
        await EmiPlan.bulkCreate([
            { variant_id: iphoneSilver256.id, monthly_payment: 44967, tenure: 3, interest_rate: 0, cashback: 1500 },
            { variant_id: iphoneSilver256.id, monthly_payment: 22483, tenure: 6, interest_rate: 0, cashback: 1500 },
            { variant_id: iphoneSilver256.id, monthly_payment: 14989, tenure: 9, interest_rate: 0, cashback: 1500 },
            { variant_id: iphoneSilver256.id, monthly_payment: 11242, tenure: 12, interest_rate: 0, cashback: 1500 },
            { variant_id: iphoneSilver256.id, monthly_payment: 5621, tenure: 24, interest_rate: 0, cashback: 1500 },
            { variant_id: iphoneSilver256.id, monthly_payment: 4297, tenure: 36, interest_rate: 10.5, cashback: 1500 },
            { variant_id: iphoneSilver256.id, monthly_payment: 3385, tenure: 48, interest_rate: 10.5, cashback: 1500 },
            { variant_id: iphoneSilver256.id, monthly_payment: 2842, tenure: 60, interest_rate: 10.5, cashback: 1500 },
        ]);

        // Variant 2: Desert Titanium 512GB
        const iphoneTitanium512 = await Variant.create({
            product_id: iphone.id, color: 'Desert Titanium', storage: '512 GB', mrp: 159900, price: 149900,
        });
        await uploadVariantImages(
            iphoneTitanium512.id,
            path.join(IMAGES_DIR, 'iphone17pro-titanium'),
            'iPhone 17 Pro Desert Titanium'
        );
        await EmiPlan.bulkCreate([
            { variant_id: iphoneTitanium512.id, monthly_payment: 53300, tenure: 3, interest_rate: 0, cashback: 2000 },
            { variant_id: iphoneTitanium512.id, monthly_payment: 26650, tenure: 6, interest_rate: 0, cashback: 2000 },
            { variant_id: iphoneTitanium512.id, monthly_payment: 17767, tenure: 9, interest_rate: 0, cashback: 2000 },
            { variant_id: iphoneTitanium512.id, monthly_payment: 13325, tenure: 12, interest_rate: 0, cashback: 2000 },
            { variant_id: iphoneTitanium512.id, monthly_payment: 6663, tenure: 24, interest_rate: 0, cashback: 2000 },
            { variant_id: iphoneTitanium512.id, monthly_payment: 5093, tenure: 36, interest_rate: 10.5, cashback: 2000 },
            { variant_id: iphoneTitanium512.id, monthly_payment: 4012, tenure: 48, interest_rate: 10.5, cashback: 2000 },
            { variant_id: iphoneTitanium512.id, monthly_payment: 3368, tenure: 60, interest_rate: 10.5, cashback: 2000 },
        ]);

        // ==========================================
        // PRODUCT 2: Samsung Galaxy S24 Ultra
        // ==========================================
        console.log('\n📱 Creating Samsung S24 Ultra...');
        const samsung = await Product.create({
            name: 'Samsung Galaxy S24 Ultra',
            slug: 'samsung-s24-ultra',
            description: 'Galaxy S24 Ultra features a titanium frame, 6.8-inch QHD+ Dynamic AMOLED 2X display, Snapdragon 8 Gen 3 processor, 200MP main camera with advanced AI features, and built-in S Pen.',
            seller_name: 'Samsung Official Store',
            shipping_dispatch_time: 'Dispatch in less than 24 hours',
            shipping_delivery_time: 'Delivery in 2-5 working days after dispatch',
            downpayment: 29,
        });

        // Samsung Specifications
        await ProductSpecification.bulkCreate([
            { product_id: samsung.id, spec_key: 'Storage', spec_value: '256 GB / 512 GB', display_order: 1 },
            { product_id: samsung.id, spec_key: 'Color', spec_value: 'Titanium Gray, Titanium Violet', display_order: 2 },
            { product_id: samsung.id, spec_key: 'Front Camera', spec_value: '12MP', display_order: 3 },
            { product_id: samsung.id, spec_key: 'Front Camera Features', spec_value: '12MP f/2.2 front camera with autofocus, Dual Pixel AF, 4K@30/60fps video, Night mode, HDR10+ recording, and Super Steady stabilization.', display_order: 4 },
            { product_id: samsung.id, spec_key: 'Rear Camera', spec_value: '200MP + 50MP + 12MP + 10MP', display_order: 5 },
            { product_id: samsung.id, spec_key: 'Rear Camera Features', spec_value: '200MP main with OIS, 50MP 5x optical telephoto, 12MP ultrawide, 10MP 3x telephoto. 8K video, 100x Space Zoom, Nightography with AI, ProVisual engine.', display_order: 6 },
            { product_id: samsung.id, spec_key: 'Screen Size', spec_value: '6.8 inch', display_order: 7 },
            { product_id: samsung.id, spec_key: 'Screen Resolution', spec_value: '3120 x 1440 Pixels (QHD+)', display_order: 8 },
            { product_id: samsung.id, spec_key: 'Screen Type', spec_value: 'Dynamic AMOLED 2X', display_order: 9 },
            { product_id: samsung.id, spec_key: 'Processor', spec_value: 'Snapdragon 8 Gen 3 for Galaxy', display_order: 10 },
            { product_id: samsung.id, spec_key: 'Core', spec_value: 'Octa Core', display_order: 11 },
            { product_id: samsung.id, spec_key: 'Operating System', spec_value: 'Android 14, One UI 6.1', display_order: 12 },
            { product_id: samsung.id, spec_key: 'SIM Type', spec_value: 'Dual Sim (Nano + eSIM)', display_order: 13 },
            { product_id: samsung.id, spec_key: 'S Pen', spec_value: 'Included (Built-in)', display_order: 14 },
            { product_id: samsung.id, spec_key: 'Package', spec_value: 'Handset, USB C Cable, SIM Ejector Pin, Documentation', display_order: 15 },
        ]);
        console.log('   📋 Samsung specs added.');

        // Variant 1: Titanium Gray 256GB
        const samsungGray256 = await Variant.create({
            product_id: samsung.id, color: 'Titanium Gray', storage: '256 GB', mrp: 129999, price: 119999,
        });
        await uploadVariantImages(
            samsungGray256.id,
            path.join(IMAGES_DIR, 's24ultra-gray'),
            'Galaxy S24 Ultra Gray'
        );
        await EmiPlan.bulkCreate([
            { variant_id: samsungGray256.id, monthly_payment: 40000, tenure: 3, interest_rate: 0, cashback: 1500 },
            { variant_id: samsungGray256.id, monthly_payment: 20000, tenure: 6, interest_rate: 0, cashback: 1500 },
            { variant_id: samsungGray256.id, monthly_payment: 13333, tenure: 9, interest_rate: 0, cashback: 1500 },
            { variant_id: samsungGray256.id, monthly_payment: 10000, tenure: 12, interest_rate: 0, cashback: 1500 },
            { variant_id: samsungGray256.id, monthly_payment: 5000, tenure: 24, interest_rate: 0, cashback: 1500 },
            { variant_id: samsungGray256.id, monthly_payment: 3822, tenure: 36, interest_rate: 10.5, cashback: 1500 },
            { variant_id: samsungGray256.id, monthly_payment: 3012, tenure: 48, interest_rate: 10.5, cashback: 1500 },
            { variant_id: samsungGray256.id, monthly_payment: 2528, tenure: 60, interest_rate: 10.5, cashback: 1500 },
        ]);

        // Variant 2: Titanium Violet 512GB
        const samsungViolet512 = await Variant.create({
            product_id: samsung.id, color: 'Titanium Violet', storage: '512 GB', mrp: 144999, price: 134999,
        });
        await uploadVariantImages(
            samsungViolet512.id,
            path.join(IMAGES_DIR, 's24ultra-violet'),
            'Galaxy S24 Ultra Violet'
        );
        await EmiPlan.bulkCreate([
            { variant_id: samsungViolet512.id, monthly_payment: 45000, tenure: 3, interest_rate: 0, cashback: 2000 },
            { variant_id: samsungViolet512.id, monthly_payment: 22500, tenure: 6, interest_rate: 0, cashback: 2000 },
            { variant_id: samsungViolet512.id, monthly_payment: 15000, tenure: 9, interest_rate: 0, cashback: 2000 },
            { variant_id: samsungViolet512.id, monthly_payment: 11250, tenure: 12, interest_rate: 0, cashback: 2000 },
            { variant_id: samsungViolet512.id, monthly_payment: 5625, tenure: 24, interest_rate: 0, cashback: 2000 },
            { variant_id: samsungViolet512.id, monthly_payment: 4300, tenure: 36, interest_rate: 10.5, cashback: 2000 },
            { variant_id: samsungViolet512.id, monthly_payment: 3389, tenure: 48, interest_rate: 10.5, cashback: 2000 },
            { variant_id: samsungViolet512.id, monthly_payment: 2845, tenure: 60, interest_rate: 10.5, cashback: 2000 },
        ]);

        // ==========================================
        // PRODUCT 3: Google Pixel 9 Pro
        // ==========================================
        console.log('\n📱 Creating Pixel 9 Pro...');
        const pixel = await Product.create({
            name: 'Google Pixel 9 Pro',
            slug: 'pixel-9-pro',
            description: 'Google Pixel 9 Pro features the Tensor G4 chip, 6.3-inch Super Actua display, a triple camera system with 50MP main + 48MP ultrawide + 48MP telephoto lens, 7 years of OS and security updates.',
            seller_name: 'Google Authorized Retailer',
            shipping_dispatch_time: 'Dispatch in less than 48 hours',
            shipping_delivery_time: 'Delivery in 3-7 working days after dispatch',
            downpayment: 19,
        });

        // Pixel Specifications
        await ProductSpecification.bulkCreate([
            { product_id: pixel.id, spec_key: 'Storage', spec_value: '128 GB / 256 GB', display_order: 1 },
            { product_id: pixel.id, spec_key: 'Color', spec_value: 'Obsidian, Porcelain', display_order: 2 },
            { product_id: pixel.id, spec_key: 'Front Camera', spec_value: '42MP', display_order: 3 },
            { product_id: pixel.id, spec_key: 'Front Camera Features', spec_value: '42MP f/2.2 ultra-wide selfie cam with autofocus, Night Sight, Face Unblur, Real Tone, 4K@30fps video, and cinematic bokeh effects.', display_order: 4 },
            { product_id: pixel.id, spec_key: 'Rear Camera', spec_value: '50MP + 48MP + 48MP', display_order: 5 },
            { product_id: pixel.id, spec_key: 'Rear Camera Features', spec_value: '50MP Octa PD main with OIS, 48MP ultrawide with autofocus and Macro Focus, 48MP telephoto with 5x optical zoom. Super Res Zoom up to 30x, Magic Eraser, Best Take.', display_order: 6 },
            { product_id: pixel.id, spec_key: 'Screen Size', spec_value: '6.3 inch', display_order: 7 },
            { product_id: pixel.id, spec_key: 'Screen Resolution', spec_value: '2856 x 1280 Pixels', display_order: 8 },
            { product_id: pixel.id, spec_key: 'Screen Type', spec_value: 'Super Actua LTPO OLED', display_order: 9 },
            { product_id: pixel.id, spec_key: 'Processor', spec_value: 'Google Tensor G4', display_order: 10 },
            { product_id: pixel.id, spec_key: 'Core', spec_value: 'Octa Core', display_order: 11 },
            { product_id: pixel.id, spec_key: 'Operating System', spec_value: 'Android 14', display_order: 12 },
            { product_id: pixel.id, spec_key: 'SIM Type', spec_value: 'Nano SIM + eSIM', display_order: 13 },
            { product_id: pixel.id, spec_key: 'Package', spec_value: 'Handset, USB C Cable, Quick Switch Adapter, SIM Tool, Documentation', display_order: 14 },
        ]);
        console.log('   📋 Pixel specs added.');

        // Variant 1: Obsidian 128GB
        const pixelObsidian128 = await Variant.create({
            product_id: pixel.id, color: 'Obsidian', storage: '128 GB', mrp: 109999, price: 99999,
        });
        await uploadVariantImages(
            pixelObsidian128.id,
            path.join(IMAGES_DIR, 'pixel9pro-obsidian'),
            'Pixel 9 Pro Obsidian'
        );
        await EmiPlan.bulkCreate([
            { variant_id: pixelObsidian128.id, monthly_payment: 33333, tenure: 3, interest_rate: 0, cashback: 1000 },
            { variant_id: pixelObsidian128.id, monthly_payment: 16667, tenure: 6, interest_rate: 0, cashback: 1000 },
            { variant_id: pixelObsidian128.id, monthly_payment: 11111, tenure: 9, interest_rate: 0, cashback: 1000 },
            { variant_id: pixelObsidian128.id, monthly_payment: 8333, tenure: 12, interest_rate: 0, cashback: 1000 },
            { variant_id: pixelObsidian128.id, monthly_payment: 4167, tenure: 24, interest_rate: 0, cashback: 1000 },
            { variant_id: pixelObsidian128.id, monthly_payment: 3185, tenure: 36, interest_rate: 10.5, cashback: 1000 },
            { variant_id: pixelObsidian128.id, monthly_payment: 2510, tenure: 48, interest_rate: 10.5, cashback: 1000 },
            { variant_id: pixelObsidian128.id, monthly_payment: 2107, tenure: 60, interest_rate: 10.5, cashback: 1000 },
        ]);

        // Variant 2: Porcelain 256GB
        const pixelPorcelain256 = await Variant.create({
            product_id: pixel.id, color: 'Porcelain', storage: '256 GB', mrp: 119999, price: 109999,
        });
        await uploadVariantImages(
            pixelPorcelain256.id,
            path.join(IMAGES_DIR, 'pixel9pro-porcelain'),
            'Pixel 9 Pro Porcelain'
        );
        await EmiPlan.bulkCreate([
            { variant_id: pixelPorcelain256.id, monthly_payment: 36667, tenure: 3, interest_rate: 0, cashback: 1500 },
            { variant_id: pixelPorcelain256.id, monthly_payment: 18333, tenure: 6, interest_rate: 0, cashback: 1500 },
            { variant_id: pixelPorcelain256.id, monthly_payment: 12222, tenure: 9, interest_rate: 0, cashback: 1500 },
            { variant_id: pixelPorcelain256.id, monthly_payment: 9167, tenure: 12, interest_rate: 0, cashback: 1500 },
            { variant_id: pixelPorcelain256.id, monthly_payment: 4583, tenure: 24, interest_rate: 0, cashback: 1500 },
            { variant_id: pixelPorcelain256.id, monthly_payment: 3503, tenure: 36, interest_rate: 10.5, cashback: 1500 },
            { variant_id: pixelPorcelain256.id, monthly_payment: 2760, tenure: 48, interest_rate: 10.5, cashback: 1500 },
            { variant_id: pixelPorcelain256.id, monthly_payment: 2317, tenure: 60, interest_rate: 10.5, cashback: 1500 },
        ]);

        console.log('\n🎉 Seed data inserted successfully!');
        console.log('   📦 3 Products');
        console.log('   🎨 6 Variants');
        console.log('   🖼️  Images uploaded to Cloudinary');
        console.log('   💰 48 EMI Plans');
        console.log('   📋 43 Product Specifications');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};

seedData();
