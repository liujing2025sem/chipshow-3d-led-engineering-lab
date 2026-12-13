import {catalog,controllers,rates,presets,alerts,redFlags,parseRfpText,computeRfpPlan,readHash,renderElevationSvg,toStandaloneSvg} from './rfp_copilot_core.mjs'
const languages=`en|English|LED RFP Copilot|Paste raw RFP / tender clause|Wall configuration|Series|Pixel pitch|Width|Height|Market|Supply|Ambient|Rear clearance|Depth|Controller|Energy tariff|Hours per day|Front elevation|Cabinets|Native resolution|Bare LED mass|Ports|Branches|5-year electricity|Freight|Tender review|Copy|Share link|Download SVG|Print A4|Request factory BOM|Copied to clipboard|Check inputs|Boardroom 4K COB|US 14×48 ft DOOH|EU Atrium Louver 41.36%|EU 30mA RCD Auditorium|GCC 55°C Desert Plaza|Touring Curved xR Stage|Specifications|Paste stays on this device|Select lot|Confirm|Power|Active window|Whole-sign evidence|Isolate supply|Step down voltage|Split loads|Clarify scope|Traffic signs only|Check aperture|Vacuum service|Order spares|Check depth|Reduce brightness|Test heat|Check ports|Split processors|Confirm pitch|Review voltage|Check signal|Review link|Emergency dimming
ar|العربية|مراجعة مناقصات شاشات LED|ألصق نص المناقصة أو شروطها|إعداد الشاشة|السلسلة|تباعد البكسل|العرض|الارتفاع|السوق|الجهد|حرارة الجو|الخلوص الخلفي|العمق|وحدة التحكم|تعرفة الكهرباء|ساعات التشغيل يومياً|الواجهة الأمامية|الوحدات|الدقة الأصلية|وزن الشاشة|المنافذ|الدوائر|كهرباء خمس سنوات|الشحن|مراجعة الشروط|نسخ|نسخ الرابط|تنزيل SVG|طباعة A4|اطلب قائمة مواد المصنع|تم النسخ إلى الحافظة|راجع المدخلات|قاعة اجتماعات 4K COB|إعلان أمريكي 14×48 ft|ردهة أوروبية 41.36%|قاعة أوروبية 30 mA|ساحة خليجية 55°C|مسرح منحني xR|المواصفات|يبقى النص على جهازك|اختر الحصة|تأكيد|القدرة|النافذة الفعالة|اعتماد اللوحة كاملة|فصل التغذية|خفض الجهد|وزّع الأحمال|راجع نطاق المعيار|للمرور فقط|تحقق من الفتحات|صيانة بالشفط|اطلب قطع غيار|راجع العمق|خفّض السطوع|اختبار حراري|راجع المنافذ|وزّع الحمل بين المعالجات|راجع التباعد|راجع الجهد|راجع الإشارة|راجع الرابط|تعتيم طارئ
de|Deutsch|LED-Ausschreibungsprüfung|Ausschreibungstext einfügen|Videowand|Serie|Pixelabstand|Breite|Höhe|Markt|Netzspannung|Umgebung|Abstand hinten|Tiefe|Controller|Stromtarif|Stunden pro Tag|Vorderansicht|Gehäuse|Native Auflösung|LED-Nettogewicht|Anschlüsse|Stromkreise|Strom für 5 Jahre|Fracht|Prüfhinweise|Kopieren|Link kopieren|SVG laden|A4 drucken|Stückliste anfordern|In die Zwischenablage kopiert|Eingaben prüfen|Konferenz 4K COB|US-Werbung 14×48 ft|EU-Atrium 41.36%|EU-Saal 30 mA|Golfregion 55°C|Gebogene xR-Bühne|Leistungstext|Der Text bleibt lokal|Los wählen|Prüfen|Leistung|Aktives Bild|Gesamtschild prüfen|Netztrennung|Spannung senken|Last verteilen|Geltung klären|Nur Verkehr|Öffnung prüfen|Saugwerkzeug|Ersatzteile|Tiefe prüfen|Helligkeit senken|Wärmetest|Ports prüfen|Controller aufteilen|Pixelabstand|Spannung|Signal prüfen|Link prüfen|Notdimmung
es|Español|Licitaciones LED|Pegar las bases del concurso|Configurar pantalla|Serie|Paso de píxel|Ancho|Alto|Mercado|Tensión|Ambiente|Espacio trasero|Fondo|Controlador|Tarifa eléctrica|Horas al día|Alzado frontal|Gabinetes|Resolución nativa|Peso neto LED|Puertos|Circuitos|Electricidad a 5 años|Envío|Revisión del pliego|Copiar|Copiar enlace|Descargar SVG|Imprimir A4|Solicitar lista de materiales|Copiado al portapapeles|Revise los datos|Sala 4K COB|Valla EE. UU. 14×48 ft|Atrio UE 41.36%|Auditorio UE 30 mA|Plaza del Golfo 55°C|Escenario curvo xR|Especificaciones|El texto permanece en su dispositivo|Elegir lote|Verificar|Potencia|Área activa|Certificar cartel completo|Seccionamiento|Reducir tensión|Dividir carga|Aclarar norma|Solo tráfico|Verificar apertura|Servicio por succión|Repuestos|Verificar fondo|Reducir brillo|Ensayo térmico|Revisar puertos|Repartir procesadores|Revisar paso|Revisar tensión|Revisar señal|Revisar enlace|Atenuación de emergencia
fr|Français|Appels d’offres LED|Coller le cahier des charges|Configurer le mur|Série|Pas de pixel|Largeur|Hauteur|Marché|Tension|Ambiance|Dégagement arrière|Profondeur|Contrôleur|Tarif électrique|Heures par jour|Élévation de face|Caissons|Définition native|Masse LED nette|Ports|Circuits|Électricité sur 5 ans|Fret|Points à vérifier|Copier|Copier le lien|Télécharger SVG|Imprimer A4|Demander la nomenclature|Copié dans le presse-papiers|Vérifier les valeurs|Réunion 4K COB|Panneau US 14×48 ft|Atrium UE 41.36%|Salle UE 30 mA|Place du Golfe 55°C|Scène incurvée xR|Clauses|Le texte reste sur cet appareil|Choisir un lot|Vérifier|Puissance|Zone active|Enseigne complète|Sectionnement|Abaisser la tension|Répartir la charge|Clarifier la norme|Trafic uniquement|Taux d’ouverture|Entretien par ventouse|Pièces de rechange|Vérifier la profondeur|Réduire la luminance|Essai thermique|Vérifier les ports|Répartir sur plusieurs contrôleurs|Vérifier le pas|Vérifier la tension|Vérifier le signal|Vérifier le lien|Mode de secours
ja|日本語|LED 入札事前審査|入札仕様書を貼り付け|画面設定|シリーズ|画素ピッチ|幅|高さ|市場|電圧|周囲温度|背面余裕|奥行|コントローラー|電力単価|一日の稼働時間|正面図|筐体数|物理解像度|本体質量|ポート|分岐回路|5年間の電気代|輸送|確認事項|コピー|リンクをコピー|SVG を保存|A4 印刷|工場に部品表を依頼|コピーしました|入力値を確認|会議室 4K COB|米国看板 14×48 ft|欧州吹抜け 41.36%|欧州講堂 30 mA|湾岸広場 55°C|曲面 xR 舞台|仕様書|貼り付けた内容は端末内に保持|区分を選択|要確認|消費電力|有効画面|看板全体の認証|電源遮断|降圧が必要|負荷を分散|適用範囲を確認|交通標識専用|開口率を確認|吸着工具を使用|予備品を確保|奥行を確認|輝度を下げる|熱試験|ポートを確認|制御機を分割|ピッチを確認|電圧を確認|信号を確認|リンクを確認|緊急減光
ko|한국어|LED 입찰 검토|입찰 조건 붙여넣기|화면 설정|시리즈|픽셀 피치|너비|높이|시장|전압|주변 온도|후면 간격|깊이|컨트롤러|전기 요금|일일 가동 시간|정면도|캐비닛|기본 해상도|본체 중량|포트|분기 회로|5년 전기료|운송|검토 사항|복사|링크 복사|SVG 다운로드|A4 인쇄|공장 자재 명세 요청|클립보드에 복사됨|입력 확인|회의실 4K COB|미국 광고 14×48 ft|유럽 아트리움 41.36%|유럽 강당 30 mA|걸프 광장 55°C|곡면 xR 무대|시방서|입력 내용은 기기에 보관됩니다|구역 선택|확인|전력|유효 화면|간판 전체 인증|전원 차단|강압 필요|부하 분산|적용 범위 확인|교통 전용|개구율 확인|흡착식 정비|예비품 확보|깊이 확인|휘도 조정|열 시험|포트 확인|제어기 분할|피치 확인|전압 확인|신호 확인|링크 확인|비상 감광
pt-BR|Português|Licitações de LED|Cole o edital|Configurar painel|Série|Passo de pixel|Largura|Altura|Mercado|Tensão|Ambiente|Folga traseira|Profundidade|Controladora|Tarifa de energia|Horas por dia|Vista frontal|Gabinetes|Resolução nativa|Peso líquido|Portas|Circuitos|Energia em 5 anos|Frete|Revisão do edital|Copiar|Copiar link|Baixar SVG|Imprimir A4|Solicitar lista de materiais|Copiado para a área de transferência|Verifique os dados|Sala 4K COB|Painel EUA 14×48 ft|Átrio UE 41.36%|Auditório UE 30 mA|Praça do Golfo 55°C|Palco curvo xR|Especificações|O texto fica neste dispositivo|Selecionar lote|Verificar|Potência|Área ativa|Certificar placa inteira|Seccionamento|Reduzir tensão|Dividir carga|Esclarecer norma|Só trânsito|Verificar abertura|Manutenção por sucção|Peças de reposição|Verificar fundo|Reduzir brilho|Ensaio térmico|Conferir portas|Dividir controle|Verificar passo|Verificar tensão|Verificar sinal|Verificar link|Redução de emergência
vi|Tiếng Việt|Rà soát hồ sơ thầu LED|Dán điều khoản mời thầu|Cấu hình màn hình|Dòng|Bước điểm ảnh|Rộng|Cao|Thị trường|Điện áp|Nhiệt độ|Khoảng hở sau|Chiều sâu|Bộ điều khiển|Giá điện|Giờ mỗi ngày|Hình chiếu đứng|Số thùng LED|Độ phân giải gốc|Khối lượng tịnh|Cổng|Mạch nhánh|Tiền điện 5 năm|Vận chuyển|Kiểm tra điều khoản|Sao chép|Chép liên kết|Tải SVG|In A4|Yêu cầu bảng vật tư|Đã sao chép|Kiểm tra dữ liệu|Phòng họp 4K COB|Biển Mỹ 14×48 ft|Sảnh EU 41.36%|Hội trường EU 30 mA|Quảng trường 55°C|Sân khấu cong xR|Thông số|Văn bản nằm trên thiết bị này|Chọn gói|Xác minh|Công suất|Vùng hiển thị|Chứng nhận toàn biển|Ngắt điện|Hạ áp|Chia tải|Kiểm tra phạm vi|Chỉ giao thông|Kiểm tra độ mở|Bảo trì bằng giác hút|Phụ tùng|Kiểm tra chiều sâu|Giảm độ sáng|Thử nhiệt|Kiểm tra cổng|Chia bộ điều khiển|Kiểm tra bước ảnh|Kiểm tra điện áp|Kiểm tra tín hiệu|Kiểm tra liên kết|Giảm sáng khẩn cấp
zh-CN|简体中文|LED 投标预审|粘贴招标原文或条款|屏体配置|系列|像素间距|净宽|净高|市场|供电电压|环境温度|背部净空|箱体深度|控制器|电价|每日运行小时|正立面图|箱体数量|原生分辨率|裸屏重量|网口|支路|五年电费|海运|条款复核|复制|复制分享链接|下载 SVG 蓝图|打印 A4|向工厂索取物料清单|已复制到剪贴板|请检查输入|会议室 4K COB|美国户外 14×48 ft|欧盟中庭 41.36%|欧盟礼堂 30 mA|海湾广场 55°C|巡演曲面 xR|技术标条款|粘贴内容仅在本机处理|选择标段|需确认|功率|有效画面|整牌认证|隔离开关|必须降压|拆分漏电保护支路|撤回误用的交通标准|限道路交通|复核整板开孔率|双吸盘真空前维护|补足同批备件|核对安装深度|高温降亮|补充热测试|按整箱配网口|拆分控制器|复核点间距|复核电压|复核信号|链接参数已剔除|应急降亮
zh-TW|繁體中文|LED 投標預審|貼上招標原文或條款|顯示牆設定|系列|像素間距|淨寬|淨高|市場|供電電壓|環境溫度|背部淨空|箱體深度|控制器|電價|每日運行小時|正立面圖|箱體數量|原生解析度|裸屏重量|網路埠|分路|五年電費|海運|條款複核|複製|複製分享連結|下載 SVG 藍圖|列印 A4|向工廠索取物料清單|已複製到剪貼簿|請檢查輸入|會議室 4K COB|美國戶外 14×48 ft|歐盟中庭 41.36%|歐盟禮堂 30 mA|海灣廣場 55°C|巡演曲面 xR|規格條款|貼上內容僅在本機處理|選擇標段|需確認|功率|有效畫面|整牌認證|隔離開關|必須降壓|分拆漏電保護迴路|釐清交通標準|限道路交通|複核開孔率|雙吸盤真空前維護|補足同批備件|確認安裝深度|高溫降亮|補充熱測試|按整箱配埠|拆分控制器|確認點間距|確認電壓|確認訊號|檢查連結|緊急降亮
nl|Nederlands|LED-aanbestedingen|Plak de aanbestedingstekst|Scherm instellen|Serie|Pixelafstand|Breedte|Hoogte|Markt|Spanning|Omgeving|Ruimte achter|Diepte|Controller|Stroomtarief|Uren per dag|Vooraanzicht|Kasten|Eigen resolutie|Nettogewicht|Poorten|Groepen|Stroom over 5 jaar|Vracht|Controlepunten|Kopiëren|Link kopiëren|SVG downloaden|A4 afdrukken|Stuklijst aanvragen|Gekopieerd naar klembord|Controleer invoer|Vergaderzaal 4K COB|VS-reclame 14×48 ft|EU-atrium 41.36%|EU-zaal 30 mA|Golfregio 55°C|Gebogen xR-podium|Bestek|De tekst blijft lokaal|Kies perceel|Controleren|Vermogen|Actief vlak|Hele bord keuren|Scheider|Spanning verlagen|Last verdelen|Norm verduidelijken|Alleen verkeer|Opening controleren|Zuignapservice|Reserveonderdelen|Diepte controleren|Helderheid verlagen|Warmtetest|Poorten controleren|Controllers verdelen|Pixelafstand|Spanning controleren|Signaal controleren|Link controleren|Nooddimming
it|Italiano|Gare LED|Incolla il capitolato|Configura schermo|Serie|Passo pixel|Larghezza|Altezza|Mercato|Tensione|Ambiente|Spazio posteriore|Profondità|Controller|Tariffa elettrica|Ore al giorno|Prospetto frontale|Moduli|Risoluzione nativa|Peso netto|Porte|Circuiti|Energia in 5 anni|Trasporto|Verifica gara|Copia|Copia link|Scarica SVG|Stampa A4|Richiedi distinta materiali|Copiato negli appunti|Controlla i dati|Sala 4K COB|Cartellone USA 14×48 ft|Atrio UE 41.36%|Auditorium UE 30 mA|Piazza del Golfo 55°C|Palco curvo xR|Specifiche|Il testo resta sul dispositivo|Scegli lotto|Verifica|Potenza|Area attiva|Certificare insegna|Sezionatore|Ridurre tensione|Dividere carico|Chiarire ambito|Solo traffico|Verificare apertura|Manutenzione a ventosa|Ricambi|Verificare profondità|Ridurre luminosità|Prova termica|Verificare porte|Dividere i processori|Verificare passo|Verificare tensione|Verificare segnale|Verificare link|Riduzione di emergenza
ru|Русский|Проверка тендера LED|Вставьте условия тендера|Настройка экрана|Серия|Шаг пикселя|Ширина|Высота|Рынок|Напряжение|Температура|Зазор сзади|Глубина|Контроллер|Тариф|Часов в день|Вид спереди|Кабинеты|Разрешение|Масса экрана|Порты|Линии|Энергия за 5 лет|Доставка|Проверка условий|Копировать|Ссылка|Скачать SVG|Печать A4|Запросить ведомость|Скопировано в буфер обмена|Проверьте данные|Переговорная 4K COB|Реклама США 14×48 ft|Атриум ЕС 41.36%|Зал ЕС 30 mA|Площадь 55°C|Сцена xR|Спецификации|Текст остаётся на устройстве|Выберите лот|Проверить|Мощность|Активная область|Сертификат вывески|Разъединитель|Понизить напряжение|Разделить нагрузку|Уточнить стандарт|Только для дорог|Проверить просвет|Вакуумное снятие|Запасные части|Проверить глубину|Снизить яркость|Тепловой тест|Проверить порты|Разделить контроллеры|Проверить шаг|Проверить питание|Проверить сигнал|Проверить ссылку|Аварийный режим
tr|Türkçe|LED ihale kontrolü|Şartnameyi yapıştırın|Ekran ayarları|Seri|Piksel aralığı|Genişlik|Yükseklik|Pazar|Gerilim|Ortam|Arka boşluk|Derinlik|Kontrolcü|Elektrik tarifesi|Günlük saat|Ön görünüş|Kabinler|Doğal çözünürlük|Net ağırlık|Portlar|Devreler|5 yıllık elektrik|Nakliye|İhale kontrolü|Kopyala|Bağlantıyı kopyala|SVG indir|A4 yazdır|Malzeme listesi iste|Panoya kopyalandı|Girdileri kontrol edin|Toplantı 4K COB|ABD pano 14×48 ft|AB atriyum 41.36%|AB salon 30 mA|Körfez meydanı 55°C|Kavisli xR sahne|Şartname|Metin cihazda kalır|Kısım seçin|Kontrol|Güç|Etkin alan|Tabela belgesi|Ayırıcı|Gerilimi düşür|Yükü böl|Kapsamı doğrula|Sadece trafik|Açıklığı doğrula|Vakumlu bakım|Yedek parçalar|Derinliği doğrula|Parlaklığı azalt|Isı deneyi|Portları doğrula|Kontrolcüleri böl|Aralığı doğrula|Gerilimi doğrula|Sinyali doğrula|Bağlantıyı doğrula|Acil karartma`.split('\n').map(s=>s.split('|'))
const $=id=>document.getElementById(id)
const embedded=location.href==='about:srcdoc'
const canonical=document.querySelector('link[rel=canonical]').href
const query=new URLSearchParams((embedded?parent:window).location.search)
const options=entries=>entries.map(([k,v])=>`<option value="${k}">${v}</option>`).join('')
$('lang').innerHTML=options(languages)
$('lang').value=query.get('lang')||(embedded?'zh-CN':'en')
if (!$('lang').value) throw new RangeError('Unknown language')
const ids=Object.keys(presets)
const names='UL NEC STEP RCD EN ROAD OPEN FRONT SPARE DEPTH HEAT HOT PORT CAP PITCH VOLT SIGNAL INVALID_HASH_PARAM_SANITIZED INTERNAL'.split(' ')
const fieldMap={series:5,pitch:6,w:7,h:8,region:9,v:10,amb:11,recess:12,depth:13,ctrl:14,currency:15,rate:15,hours:16}
const units={w:'mm',h:'mm',v:'V',amb:'°C',recess:'mm',depth:'mm',rate:'/ kWh'}
const named=dict=>Object.entries(dict).map(([k,v])=>[k,v.name])
const pairs=items=>items.map(k=>[k,k])
const choices={series:named(catalog),region:pairs(['US','EU','KSA','UAE']),v:pairs([120,208,230,240,277,400,480]),ctrl:named(controllers),
  currency:[['USD','EIA · USD 0.1427'],['EUR','Eurostat · EUR 0.18']]}
let l,scan,config,plan,preset,ref='',warning='',timer
const bdi=s=>`<bdi dir="ltr">${s}</bdi>`
const local=s=>l[0]==='ar'?s.replace(/[A-Za-z0-9][A-Za-z0-9×.%°]*(?: [A-Za-z0-9]+)*/g,bdi):s
function language() {
  l=languages.find(row=>row[0]===$('lang').value)
  document.documentElement.lang=l[0]
  document.documentElement.dir=l[0]==='ar'?'rtl':'ltr'
  document.title=l[2]+' · Chipshow'
  document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=local(l[el.dataset.i]))
  $('presets').innerHTML=ids.map((key,i)=>`<button data-preset="${key}">${local(l[33+i])}</button>`).join('')
  $('fields').innerHTML=Object.entries(fieldMap).map(([key,i])=>{
    const select=Object.hasOwn(choices,key)||['depth','pitch'].includes(key)
    const control=select?`<select dir="ltr" id="${key}"></select>`:`<input dir="ltr" id="${key}" type="number" step="any" required>`
    return `<label>${l[i]} ${units[key]?bdi(units[key]):''}${control}</label>`
  }).join('')
  for (const [k,opts] of Object.entries(choices)) $(k).innerHTML=options(opts)
}
function fill() {
  const hw=catalog[config.series]
  $('pitch').innerHTML=options(Object.keys(hw.pixels).map(k=>[k,'P'+k]))
  $('depth').innerHTML=options(pairs(config.series==='trans'?[75,80]:[hw.size[2]]))
  for (const key of Object.keys(config)) $(key).value=config[key]
  $('lot').hidden=scan.lots.length<2
  render()
}
function link() {
  const base=embedded?canonical:location.origin+location.pathname
  return base+'?lang='+l[0]+'#'+new URLSearchParams({preset,...config})
}
function render() {
  for (const btn of $('presets').children) btn.setAttribute('aria-pressed',btn.dataset.preset===preset)
  try {plan=computeRfpPlan(config)}
  catch (e) {
    if (!(e instanceof RangeError)) throw e
    return invalid(l[32]+' · '+e.message)
  }
  $('error').textContent=''
  $('result').hidden=false
  $('share').disabled=$('print').disabled=false
  const p=plan,s=p.signal,a=p.electric
  $('model').textContent=p.title
  $('cad').innerHTML=renderElevationSvg(p,ref)
  const metrics=[
    [18,`${p.cols} × ${p.rows} = ${p.count}`,`${p.width} × ${p.height} mm · ${p.area.toFixed(2)} m²`],
    [19,`${p.nx} × ${p.ny} px`,`${s.total.toLocaleString('en')} / ${s.cap.toLocaleString('en')} px`],
    [44,`${p.ax} × ${p.ay} px`,`L/R · T/B  ${p.crop.join(' / ')} px`],
    [21,`${s.chains.length} × 1G · ≥${s.boxes}×`,`${s.minimum} min · ${s.chains.length} rect · ${s.rowCeiling} row`],
    [20,`${p.kg} kg · ${p.lb.toFixed(1)} lb`,`${(p.kg/p.area).toFixed(2)} kg/m²`],
    [22,`${a.branches} × ${a.branchV} V`,`${a.psus} PSU · ${a.rcbos} RCBO · ${Math.max(...a.split)} PSU max`],
    [43,`${a.peakKW} kW`,`${p.hw.avg} / ${p.hw.peak} W × ${p.count}`],
    [23,`${config.currency} ${Number(p.cost).toLocaleString('en',{minimumFractionDigits:2})}`,`${p.kwh.toLocaleString('en')} kWh · ${config.rate}/kWh`],
    [24,p.freight,`${p.volume.toFixed(2)} m³ · ${p.gross.toFixed(1)} kg`]]
  $('metrics').innerHTML=metrics.map(([i,val,hint])=>`<div><small>${l[i]}</small>${bdi(val)}<small dir="ltr">${hint}</small></div>`).join('')
  const flags=new Set([...scan.flags,...p.flags])
  if (p.c.series==='vms' && scan.scenario==='outdoor_dooh') flags.add('EN')
  if (p.c.series!=='vms' && scan.scenario==='traffic_vms') flags.add('ROAD')
  if (warning) flags.add(warning)
  $('flags').innerHTML=[...flags].map(f=>{
    const danger=redFlags.includes(f)||f==='RCD'&&scan.psus>=15||f==='ROAD'&&p.c.series!=='vms'||f==='OPEN'&&/50(?:\.0+)?\s*%/.test($('raw').value)
    const extra=f==='RCD'&&scan.psus?` ${scan.psus} × 0.60 = ${(scan.psus*.6).toFixed(2)} mA.`:f==='CAP'&&s.over?` +${s.over.toLocaleString('en')} px.`:f==='OPEN'?` ${p.openArea} m².`:''
    return `<div class="flag ${danger?'red':''}" data-trap="${f}"><b>${danger?'! ':''}${l[45+names.indexOf(f)]}</b>${bdi(alerts[f].replaceAll('<','&lt;')+extra)}</div>`
  }).join('')||bdi(p.hw.service)
  const critical=$('flags').querySelectorAll('.red').length
  $('notice').textContent=[scan.portal==='RFP'?'':scan.portal,scan.deadline,scan.revision].join(' ').trim()
  const summary=document.createElement('button')
  summary.className=critical?'red':''
  summary.textContent=l[25]+' · '+flags.size+(critical?'   ⚠ '+critical:'')+' ↓'
  summary.onclick=()=>$('flags').scrollIntoView({block:'center'})
  if (flags.size) $('notice').append(summary)
  $('specs').innerHTML=['CSI','EU TED','GCC'].map((name,i)=>`<div class="copyrow"><b dir="ltr">${name}</b><button data-copy="${i}">${l[26]} ${bdi(name)}</button></div><article dir="ltr" id="spec${i}"></article>`).join('')
  $('spec0').textContent=p.csi
  $('spec1').textContent=p.ted
  $('spec2').innerHTML=p.gcc
  $('bom').href='https://www.chipshow.com/contact/?'+new URLSearchParams({source:'rfp-copilot',model:p.title,cols:p.cols,rows:p.rows,region:config.region,controller:p.controller,voltage:config.v})
  if (!embedded) history.replaceState(null,'',link())
}
function invalid(message) {
  $('result').hidden=true
  $('error').textContent=message
  $('share').disabled=$('print').disabled=true
}
function analyze(lot,hash='') {
  scan=parseRfpText($('raw').value,lot)
  if (!lot) $('lot').innerHTML=options([['',l[41]],...pairs(scan.lots)])
  $('lot').hidden=scan.lots.length<2
  if (scan.error) return invalid(l[41]+' · '+scan.lots.join(' / '))
  const parsed=readHash(hash,scan.config)
  config=parsed.config
  ref=parsed.projectRef
  warning=parsed.warning
  fill()
}
function load(hash) {
  const id=new URLSearchParams(hash.slice(1)).get('preset')||ids[0]
  preset=Object.hasOwn(presets,id)||id==='custom'?id:ids[0]
  $('raw').value=preset==='custom'?'':presets[preset]
  analyze('',hash)
  if (id!==preset) $('error').textContent=l[32]+' · preset'
}
$('presets').onclick=e=>{
  const target=e.target.closest('button')
  if (target) load('#preset='+target.dataset.preset)
}
$('raw').oninput=()=>{preset='custom';analyze('')}
$('lot').onchange=()=>analyze($('lot').value)
$('lang').onchange=()=>{language();if (scan.error) analyze('');else fill()}
$('fields').oninput=e=>{
  const {id,value,valueAsNumber}=e.target
  config[id]=e.target.type==='number'?valueAsNumber:['depth','v'].includes(id)?Number(value):value
  if (id==='series') {
    const hw=catalog[value]
    config.pitch=Object.keys(hw.pixels)[0]
    config.depth=hw.size[2]
  }
  if (id==='currency') config.rate=rates[value]
  if (id==='region') config.v=value==='US'?208:230
  if (scan.error) return
  if (e.target.type==='number') render()
  else fill()
}
async function copy(value) {
  try {await (embedded?parent:window).navigator.clipboard.writeText(value)}
  catch (e) {
    $('error').textContent=e.message
    return
  }
  clearTimeout(timer)
  $('toast').textContent=l[31]
  timer=setTimeout(()=>$('toast').textContent='',2000)
}
$('share').onclick=()=>copy(link())
$('specs').onclick=e=>{
  const btn=e.target.closest('button')
  if (btn) copy($('spec'+btn.dataset.copy).innerText)
}
$('download').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([toStandaloneSvg(plan,ref)],{type:'image/svg+xml'}))
  a.download=`Chipshow_${plan.c.series}_${plan.cols}x${plan.rows}.svg`
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
$('print').onclick=()=>window.print()
const toggle=$('params').querySelector('h2')
toggle.tabIndex=0
toggle.onclick=()=>$('params').toggleAttribute('open')
toggle.onkeydown=e=>{if (e.key==='Enter') toggle.click()}
window.onhashchange=()=>load(location.hash)
language()
load(location.hash)
