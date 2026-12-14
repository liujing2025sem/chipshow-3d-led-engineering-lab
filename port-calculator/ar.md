# [حاسبة مصفوفة خزائن <bdi dir="ltr">LED</bdi> الكاملة ومنافذ <bdi dir="ltr">NovaStar 1G/5G</bdi> ونفاذية الشرائح](https://www.chipshow.com/3d-lab/port-calculator/ar/)

احسب توزيع الخزائن الكاملة دون قص، وعدد منافذ <bdi dir="ltr">1G</bdi> و <bdi dir="ltr">5G</bdi> عند <bdi dir="ltr">8-bit 60 Hz</bdi>، ونسبة الفتحات المؤطرة <bdi dir="ltr">41.36%</bdi> في <bdi dir="ltr">C-Trans</bdi>.

## كيف تحسب مصفوفة خزائن <bdi dir="ltr">Chipshow</bdi> الكاملة ومنافذ <bdi dir="ltr">NovaStar 1G/5G</bdi> ونفاذية <bdi dir="ltr">C-Trans</bdi> ?

1) يعتمد تخطيط منافذ التحكم في غرف المراقبة لعام <bdi dir="ltr">2026</bdi> على أعداد صحيحة من الخزائن باستخدام خزانة <bdi dir="ltr">Chipshow C-MAX-A COB</bdi> مقاس <bdi dir="ltr">640×480×70 mm</bdi> بنسبة <bdi dir="ltr">4:3</bdi> وصيانة أمامية بالشفط الفراغي بممر خلفي <bdi dir="ltr">0 mm</bdi>. 2) أولاً، تكوّن مصفوفة <bdi dir="ltr">8×6 = 48</bdi> خزانة <bdi dir="ltr">Chipshow C-MAX-A COB P1.25</bdi> (<bdi dir="ltr">512×384 = 196,608 px</bdi>) شاشة <bdi dir="ltr">16:9</bdi> مقاس <bdi dir="ltr">5,120×2,880 mm</bdi> بدقة <bdi dir="ltr">4,096×2,304 = 9,437,184 px</bdi> لعرض <bdi dir="ltr">4K UHD</bdi> دون قص. 3) ثانياً، عند <bdi dir="ltr">8-bit 60 Hz</bdi> عبر <bdi dir="ltr">NovaStar MX40 Pro v1.5.0 (659,722 px)</bdi> أو <bdi dir="ltr">CX40 Pro v1.5.0 (2,951,200 px)</bdi>، تثبت المعادلة <bdi dir="ltr">C_port = floor(B_port / P_cab)</bdi> أن <bdi dir="ltr">10</bdi> خزائن <bdi dir="ltr">Chipshow C-MAX-A COB P1.25</bdi> تتطلب <bdi dir="ltr">4</bdi> منافذ <bdi dir="ltr">1G</bdi> وأن <bdi dir="ltr">48</bdi> خزانة تتجاوز سقف <bdi dir="ltr">9,000,000 px</bdi>. 4) أخيراً، تملأ <bdi dir="ltr">60</bdi> خزانة <bdi dir="ltr">Chipshow C-Slim 960</bdi> لوحة <bdi dir="ltr">14×48 ft</bdi> بعدد خزائن أقل بنسبة <bdi dir="ltr">74.14%</bdi> وتحقق <bdi dir="ltr">Chipshow C-Trans</bdi> نفاذية <bdi dir="ltr">11×20×940 / 500,000 = 41.36%</bdi> وفق <bdi dir="ltr">BOM</bdi> الموقّعة.

## Chipshow <bdi dir="ltr">C-Slim 960 P4</bdi>

دول مجلس التعاون الخليجي والشرق الأوسط (<bdi dir="ltr">GCC / MENA</bdi>) · <bdi dir="ltr">230V / 400V AC · 50/60 Hz</bdi>

- إجمالي الخزائن الكاملة · <bdi dir="ltr">6 × 3 = 18</bdi>
- <bdi dir="ltr">1G · 650,000 px</bdi> · <bdi dir="ltr">2</bdi>
- منافذ <bdi dir="ltr">1G</bdi> الأساسية (<bdi dir="ltr">MX40 Pro</bdi>) · <bdi dir="ltr">2</bdi>
- منافذ <bdi dir="ltr">5G</bdi> الأساسية (<bdi dir="ltr">CX40 Pro</bdi>) · <bdi dir="ltr">1</bdi>
- المقاس الفعلي · <bdi dir="ltr">5,760 × 2,880 mm</bdi>
- <bdi dir="ltr">W × H</bdi> · <bdi dir="ltr">1,440 × 720 px</bdi>
- <bdi dir="ltr">Σ px</bdi> · <bdi dir="ltr">1,036,800 px</bdi>
- البكسلات المتبقية · <bdi dir="ltr">7,963,200 px</bdi>
- Δ العرض · <bdi dir="ltr">240 mm</bdi>
- Δ الارتفاع · <bdi dir="ltr">120 mm</bdi>
- الفواصل · <bdi dir="ltr">27</bdi>
- <bdi dir="ltr">A</bdi> · <bdi dir="ltr">16.59 m²</bdi>
- <bdi dir="ltr">MX40 Pro · ≤ 9 MP / 1G</bdi> · <bdi dir="ltr">نعم</bdi>
- <bdi dir="ltr">CX40 Pro · ≤ 9 MP / 5G</bdi> · <bdi dir="ltr">نعم</bdi>
- <bdi dir="ltr">SKU / MX40 1G</bdi> · <bdi dir="ltr">11</bdi>
- <bdi dir="ltr">MX40 · ceil(Σ px / 659,722)</bdi> · <bdi dir="ltr">2</bdi>
- نسبة الفتحات الصافية المؤطرة · <bdi dir="ltr">0.00 %</bdi>

## المعايير الهندسية المعتمدة من <bdi dir="ltr">Chipshow</bdi>؟

معايير <bdi dir="ltr">Chipshow</bdi> المعتمدة لعام <bdi dir="ltr">2026</bdi> لمصفوفات الخزائن ومنافذ <bdi dir="ltr">NovaStar 8-Bit 60 Hz</bdi> ونفاذية الشرائح

| طراز <bdi dir="ltr">Chipshow</bdi> والسيناريو | المصفوفة وإجمالي البكسل | حساب منافذ <bdi dir="ltr">1G</bdi> مقابل <bdi dir="ltr">5G</bdi> بالخزائن الكاملة | سقف المعالج والحدود الميكانيكية |
| --- | --- | --- | --- |
| غرفة تحكم <bdi dir="ltr">Chipshow C-MAX-A COB P1.25</bdi> (<bdi dir="ltr">8×6 = 48</bdi> خزانة) | <bdi dir="ltr">5,120 × 2,880 × 70 mm (16:9)</bdi> · <bdi dir="ltr">9,437,184 px</bdi> | <bdi dir="ltr">3</bdi> خزائن/منفذ <bdi dir="ltr">1G → 16</bdi> منفذاً؛ و <bdi dir="ltr">15</bdi> خزانة/منفذ <bdi dir="ltr">5G → 4</bdi> منافذ | يتجاوز سقف الشاسيه <bdi dir="ltr">9,000,000 px</bdi> بمقدار <bdi dir="ltr">437,184 px</bdi> (معالجان متزامنان)؛ شفط فراغي أمامي |
| فخ المنفذ الرابع <bdi dir="ltr">Chipshow C-MAX-A COB P1.25</bdi> (<bdi dir="ltr">5×2 = 10</bdi> خزائن) | <bdi dir="ltr">3,200 × 960 × 70 mm</bdi> · <bdi dir="ltr">1,966,080 px</bdi> | القسمة المجمعة تعطي <bdi dir="ltr">2.98</bdi>، لكن <bdi dir="ltr">ceil(10 / 3) = 4</bdi> منافذ <bdi dir="ltr">1G</bdi> أساسية | يُمنع تقسيم خزانة واحدة بين مخرجين؛ تحقّق من مخطط <bdi dir="ltr">VMP</bdi> وفق <bdi dir="ltr">BOM</bdi> |
| جدار فعاليات <bdi dir="ltr">Chipshow C-Shine-Plus P2.6</bdi> (<bdi dir="ltr">12×6 = 72</bdi> خزانة) | <bdi dir="ltr">6,000 × 3,000 × 81 mm</bdi> · <bdi dir="ltr">192×192 = 36,864 px/cab</bdi> · <bdi dir="ltr">2,654,208 px</bdi> | <bdi dir="ltr">floor(650,000/36,864)=17 → 5</bdi> منافذ <bdi dir="ltr">1G</bdi>؛ أو منفذ <bdi dir="ltr">5G CX40 Pro</bdi> واحد | أقفال انحناء <bdi dir="ltr">-10°..+10°</bdi> ووحدات أمامية مغناطيسية وصندوق طاقة سريع الفك |
| لوح واجهة <bdi dir="ltr">Chipshow C-Trans P3.91-7.8</bdi> (<bdi dir="ltr">1,000×500 mm</bdi>) | <bdi dir="ltr">1,000 × 500 × 75 mm</bdi> · قوائم جانبية <bdi dir="ltr">30 mm</bdi> وحواف <bdi dir="ltr">20 mm</bdi> | <bdi dir="ltr">11 × 20 × 940 mm = 206,800 / 500,000 mm² = 41.36%</bdi> | الفتحة المؤطرة <bdi dir="ltr">41.36%</bdi> (مقابل <bdi dir="ltr">50.00%</bdi> بدون إطار)؛ <bdi dir="ltr">VMS</bdi> محصور في <bdi dir="ltr">Chipshow C-Tra-KXB / C-Slim VMS</bdi> |

## الأسئلة الهندسية الشائعة للمشترين والاستشاريين؟

### لماذا تتطلب <bdi dir="ltr">10</bdi> خزائن <bdi dir="ltr">Chipshow C-MAX-A COB P1.25</bdi> أربعة منافذ <bdi dir="ltr">NovaStar 1G</bdi> بدلاً من ثلاثة؟

تحتوي كل خزانة <bdi dir="ltr">Chipshow C-MAX-A COB P1.25</bdi> (<bdi dir="ltr">640×480 mm</bdi>) على <bdi dir="ltr">512 × 384 = 196,608</bdi> بكسل. قسمة إجمالي <bdi dir="ltr">1,966,080</bdi> بكسل على سعة منفذ <bdi dir="ltr">MX40 Pro v1.5.0 1G (659,722 px)</bdi> توحي خطأً بثلاثة منافذ، لكن بطاقة الاستقبال لا تقبل التقسيم بين كابلين؛ لذا يحمل المنفذ <bdi dir="ltr">floor(659,722 / 196,608) = 3</bdi> خزائن كاملة وتحتاج <bdi dir="ltr">10</bdi> خزائن إلى <bdi dir="ltr">ceil(10 / 3) = 4</bdi> منافذ <bdi dir="ltr">1G</bdi>.

### كيف تبني خزائن <bdi dir="ltr">4:3</bdi> في <bdi dir="ltr">Chipshow C-MAX-A COB</bdi> شاشة <bdi dir="ltr">16:9</bdi> دقيقة ومتى نتجاوز حد <bdi dir="ltr">9,000,000</bdi> بكسل؟

بما أن أبعاد <bdi dir="ltr">640 × 480 mm</bdi> تمثل نسبة <bdi dir="ltr">4:3</bdi> أصلية، فإن مضاعفة الشبكة بنسبة <bdi dir="ltr">4:3</bdi> مثل <bdi dir="ltr">4×3 (2,560×1,440 mm)</bdi> أو <bdi dir="ltr">8×6 (5,120×2,880 mm)</bdi> تنتج شاشة <bdi dir="ltr">16:9</bdi> مطابقة مع توفير <bdi dir="ltr">3.84 m²</bdi> بفضل الصيانة الأمامية بالشفط الفراغي. وعند <bdi dir="ltr">P1.25</bdi> يبلغ مجموع <bdi dir="ltr">48</bdi> خزانة <bdi dir="ltr">9,437,184</bdi> بكسل متجاوزاً سقف <bdi dir="ltr">9,000,000</bdi> بكسل للمعالج الواحد، مما يستلزم معالجين متزامنين وفق <bdi dir="ltr">BOM</bdi> الموقّعة.

### لماذا تبلغ نفاذية <bdi dir="ltr">Chipshow C-Trans</bdi> المؤطرة <bdi dir="ltr">41.36%</bdi> بدلاً من <bdi dir="ltr">50.0%</bdi> وكيف تقارن خزانة <bdi dir="ltr">960×960 mm</bdi> بلوحة <bdi dir="ltr">14×48 ft</bdi>؟

يعطي تكرار قضيب <bdi dir="ltr">20 mm</bdi> وفراغ <bdi dir="ltr">20 mm</bdi> نسبة <bdi dir="ltr">50.0%</bdi> نظرية، غير أن لوح <bdi dir="ltr">Chipshow C-Trans</bdi> الفعلي (<bdi dir="ltr">1,000×500 mm</bdi>) يضم قائمين جانبيين بعرض <bdi dir="ltr">30 mm</bdi> وحافتين بطول <bdi dir="ltr">20 mm</bdi>، فتكون الفتحة الصافية <bdi dir="ltr">11 × 20 × 940 = 206,800 mm² / 500,000 mm² = 41.36%</bdi>. وفي فتحة <bdi dir="ltr">14×48 ft</bdi> تستوعب <bdi dir="ltr">Chipshow C-Slim 960</bdi> عدد <bdi dir="ltr">60</bdi> خزانة مقابل <bdi dir="ltr">232</bdi> خزانة صغيرة مقاس <bdi dir="ltr">500×500 mm</bdi>.

## مرجع المطابقة الكهربائية والإنشائية الإقليمي

<bdi dir="ltr">230V / 400V AC · 50/60 Hz</bdi>

<bdi dir="ltr">SASO IECEE</bdi> · <bdi dir="ltr">SABER PCoC/SCoC</bdi> · <bdi dir="ltr">GCC G-Mark</bdi> · <bdi dir="ltr">IEC 62368-1</bdi>

تحقق من خفض القدرة عند <bdi dir="ltr">55°C</bdi> ومقاومة الغبار والملوحة <bdi dir="ltr">IP66 / ISO 9227</bdi> والحماية من زيادة الجهد <bdi dir="ltr">SPD Type 2</bdi>.

تحجيم القواطع الرئيسية عند <bdi dir="ltr">1.25x</bdi> من الحمل الأقصى للون الأبيض الكامل مع إبقاء تيار التسريب الأرضي دون <bdi dir="ltr">9.0 mA</bdi> لكل قاطع تفاضلي <bdi dir="ltr">30 mA RCD</bdi> وفق <bdi dir="ltr">IEC 60364-5-53</bdi>.

حسابات أحمال الرياح والعواصف الرملية وفق كود البناء السعودي <bdi dir="ltr">SBC 301</bdi> أو <bdi dir="ltr">Eurocode 1</bdi> مع إحكام <bdi dir="ltr">IP66</bdi>.

تعتيم تلقائي ليلي بمستشعر إضاءة محيطة وفق اشتراطات البلديات الخليجية للوحات <bdi dir="ltr">DOOH</bdi>.

تخص مواصفات لوحات الرسائل المتغيّرة على الطرق السريعة طرازي <bdi dir="ltr">C-Tra-KXB / C-Slim VMS</bdi> حصراً، ولا تُستخدم للوحات التجارية أو شاشات الفعاليات.

تصنيع مباشر من مصنع شنتشن مع وحدات احتياطية مطابقة للدفعة؛ يُرجى تأكيد شهادات <bdi dir="ltr">SASO/SABER</bdi> والمخططات النهائية وفق قائمة <bdi dir="ltr">BOM</bdi> الموقّعة.

[فحص ثلاثي الأبعاد <bdi dir="ltr">60fps 3D</bdi>](https://www.chipshow.com/3d-lab/c-slim-960-outdoor/) · [مختبر الهندسة <bdi dir="ltr">3D</bdi>](https://www.chipshow.com/3d-lab/ar/)

[طلب مراجعة](mailto:manager@chipshow.com?subject=Chipshow%20C-Slim%20960%20P4%20%C2%B7%20ar%20%C2%B7%20Engineering%20review)
