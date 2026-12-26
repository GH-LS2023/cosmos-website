/* English interface for the paint studio. It loads the live studio (/products/vapor/studio/), swaps the labels before anything runs and starts it here.
   The studio's own files stay untouched, so every update of the studio is in the English version at once. A label that is not in the lists below stays Chinese until it is added. */
(function (w, d) {
  'use strict';
  var HOME = '/products/vapor/studio/';

  // labels, same in the page and in the script (keys as they stand in the studio, spaces included where they matter)
  var ALL = {
    '涂装摄影棚 · 宇宙E-BIKE': 'Paint studio · COSMOSWORKS', ' 涂装摄影棚 · 宇宙E-BIKE': ' paint studio · COSMOSWORKS',
    '转动 VAPOR Super Light、NOMAD 和 Oi!，试试不同的涂装、配件和拍摄场景，查看整车拆解动画。': 'Turn VAPOR Super Light, NOMAD and Oi! around, try finishes, parts and scenes, and watch the bike come apart.',
    '返回 ': 'Back to ', ' 产品页': ' page', '返回产品页': 'Back to the bike page', '返回车型页': 'Back to the bike',
    '全屏': 'Full screen', '全屏隐藏界面，按 Esc 或双击退出': 'Full screen without controls. Press Esc or double-tap to leave.', '复位': 'Reset', '完成': 'Done', '收起': 'Done', '关闭': 'Close', '还原': 'Reset',
    '点车身对焦　·　拖动旋转　·　双指平移　·　双击复位': 'Tap to focus · Drag to turn · Two fingers to pan · Double-tap to reset',
    '摄影棚工具': 'Studio tools', '摄影棚': 'Studio', '配件': 'Parts', '灯光': 'Light', '场景': 'Scene', '镜头': 'Camera', '整车': 'Bike', '车架': 'Frame', '前叉': 'Fork',
    '零件爆炸': 'Exploded view', '立即收回': 'Put back', '准备中…': 'Preparing…', '准备中': 'Preparing', '点击重试': 'Tap to retry', '自动展开并收回': 'Takes the bike apart and puts it back',

    // credits
    '地形与素材来源': 'Terrain and material credits',
    '外景以实地拍摄素材为参考。部分远山根据 Copernicus GLO-30 高程数据重建。道路、植被及光照经过艺术处理，不能用于导航或测量。': 'The outdoor scenes are based on footage shot on location. Some distant mountains are rebuilt from Copernicus GLO-30 elevation data. Roads, plants and light are artistic and not for navigation or measurement.',
    '盘龙古道、塔莎古道的路线及塔什库尔干河河道依据 ': 'The routes of the Panlong and Tasha ancient roads and the course of the Tashkurgan River are redrawn from open data by ', ' 的开放数据改绘。': '. ',
    '盘龙古道数据': 'Panlong road data', '塔莎古道及河道数据': 'Tasha road and river data', '部分地表、岩石与植物采用 Poly Haven 提供的 CC0 资源。': 'Some ground, rock and plant materials are CC0 resources from Poly Haven.',

    // scenes and loading
    '选择场景': 'Choose a scene', '黑棚': 'Black', '白棚': 'White', '灰棚': 'Gray', '称重': 'Scale', '风洞': 'Wind tunnel', '塔莎古道': 'Tasha Road', '盘龙古道': 'Panlong Road', '珠峰大本营': 'Everest BC', '玉龙雪山': 'Jade Dragon', '大海道': 'Dahaidao', '红其拉甫国门': 'Khunjerab', '云南程海': 'Chenghai Lake', '山丹祁连山': 'Qilian Mts', '临海林道': 'Linhai forest', '外景': 'outdoor scene',
    '载入': 'Loading ', '载入 ': 'Loading ', '正在载入': 'Loading ', '载入中': 'Loading', '重试': 'Retry', '重试 · ': 'Retry · ', '未能载入，点击重试': ' did not load. Tap to retry', '未能载入，可重新选择或重试': ' did not load. Choose again or retry', ' 暂未载入，点此重试': ' did not load. Tap to retry', '重新载入': 'Reload',
    '图形连接暂时中断，正在恢复…': 'The graphics connection was interrupted. Restoring…', '三维画面恢复失败，请重新载入。': 'The 3D view could not be restored. Please reload.', '模型未能载入，请检查连接后重试。': 'The model could not be loaded. Check your connection and try again.',
    '正在载入涂装摄影棚…': 'Loading the paint studio…', '颜色与配置仅供预览，实际以在售车型为准。': 'Colors and parts are a preview and may differ from the bikes on sale.', '请在浏览器中启用 JavaScript 以查看涂装摄影棚。': 'Please turn on JavaScript to use the paint studio. ',

    // scale and ray tracing
    '显示重量': 'Show weight', '显示整车参考重量，实际重量随尺码和配置变化': 'Shows the reference weight of the complete bike. Actual weight varies with size and build.', '称重中': 'Weighing', '整车参考 ': 'Complete bike, reference ', '，实际重量随尺码和配置变化': '. Actual weight varies with size and build.',
    '13800g起': '13800g+', '约7000g': '≈7000g', '参考': 'REF', '待称重': 'Not weighed yet',
    '光线追踪': 'Ray tracing', '立即开启光线追踪': 'Turn on ray tracing', '关闭光线追踪': 'Turn off ray tracing', '立即开启光线追踪 · ': 'Turn on ray tracing · ', '次反弹': ' bounces', '手动立即开启，停手3秒后恢复': 'Starts right away. After you move the view it comes back in 3 seconds.', '整车光线追踪反射上限': 'Ray tracing bounce limit',
    '1次': '1 bounce', '3次': '3 bounces', '6次': '6 bounces', '反射上限 ': 'Up to ', '次': ' bounces', '实时预览': 'Live preview', '基础环境光': 'Basic light', '计算环境反射…': 'Calculating reflections…', '正在计算反射…': 'Calculating reflections…', '计算整车反射…': 'Calculating reflections…', '整车反射 ': 'Reflections ', '次 · ': '× · ', '采样': ' samples', '暂停风洞后细化反射': 'Pause the tunnel to refine reflections', '设备回退至环境光': 'This device uses basic light', '灯光已关': 'Lights off',

    // wind tunnel
    '回摄影棚': 'Back to studio', '烟雾颜色': 'Smoke color', '雾量': 'Smoke', '烟雾': 'Smoke', '暂停': 'Pause', '继续': 'Continue', '模拟进度与结果': 'Simulation progress and results', '速度截面': 'Speed slice', '速度截面，查看车身各处的流速': 'Speed slice: see the air speed around the bike', '重测': 'Run again', '重新送风并计算': 'Start the wind and calculate again', '风洞计算进度': 'Wind tunnel progress', '横移 ': 'Offset ', '速度截面横向位置': 'Sideways position of the speed slice',
    '查看尾流模拟结果': 'See the wake results', '模拟进度 ': 'Simulation ', '已完成': 'Done', '建立流场': 'Building the flow', '尾流取样': 'Sampling the wake', '误差偏大': 'Error too large', '本次未通过检查，请重测': 'This run did not pass the check. Please run it again.',
    '车后': '', 'mm 均速 ': ' mm behind: ', 'm/s · 比来流': ' m/s · change ', '低': '−', '高': '+', '横截面约600×1200mm，横移': 'Cross-section about 600 × 1200 mm, offset ', '个网格点、': ' grid points, ', '个时间步。仅作模拟，不代表阻力或节省功率。': ' time steps. A simulation only. It does not show drag or saved power.',
    ' · 车架': ' · frame', '三维不可压缩流模拟，固定车轮，无骑手。仅作可视化。': '3D incompressible flow simulation, wheels fixed, no rider. For visualization only.', '生成边界…': 'Building the boundary…', '静轮无骑手 · 模拟': 'Wheels still, no rider · simulation', '静风': 'No wind', '求解中…': 'Solving…', '求解中断，请点回转箭头重测': 'The calculation stopped. Tap the round arrow to run it again.', '来流 ': 'Air speed ', '后台流场模拟时间 ': 'Simulated flow time ', 's，非实测。第': ' s, not a measurement. Step ', '步，归一化散度 RMS ': ', normalized divergence RMS ', '静态预览，三维风洞需要 WebGL 2': 'Still preview. The 3D wind tunnel needs WebGL 2.',

    // light
    '场景灯': 'Scene light', '摄影灯': 'Photo lights', '场景亮度': 'Brightness', '亮度': 'Brightness', '环境亮度': 'Brightness', '整体亮度': 'Brightness', '台面亮度': 'Table light', '日光强度': 'Sunlight', '风洞灯光': 'Tunnel lights', '顶灯': 'Top', '侧灯': 'Side', '摄影棚灯光': 'Studio lights', '扫光': 'Sweep', '左右': 'Left/right', '上下': 'Up/down', '前后': 'Front/back',
    '柔光主灯': 'Soft key', '顶光': 'Top', '逆光': 'Backlight', '正面光': 'Front', '左侧光': 'Left', '右侧光': 'Right', '斜45°': '45°', '柔光棚': 'Soft box', '方位': 'Direction', '高度': 'Height', '补光': 'Fill light', '主灯 ': 'Key ', '补光 ': 'Fill ', '主灯': 'Key light', '白光': 'White', '暖光': 'Warm', '冷光': 'Cool', '跟随场景': 'Match scene',
    '环境': 'Scene', '布光': 'Setup', '灯色': 'Color', '先开启摄影灯': 'Turn on the photo lights first', '两组灯已关闭。打开任一组灯即可照亮车身。': 'Both sets of lights are off. Turn either one on to light the bike.', '已使用': 'Light source: ', '。开启摄影灯后可调方向、亮度和灯色。': '. Turn on the photo lights to set direction, brightness and color.', '跟随场景，摄影灯单独给车身补光。': ' follows the scene. The photo lights add light to the bike only.', '当前仅用摄影灯。打开': 'Only the photo lights are on. Turn on “', '可恢复环境照明。': '” to bring the scene back.',
    '黑棚的顶部柔光和四周反射': 'Soft light from above and reflections around the black studio', '白棚的顶部柔光和四周反射': 'Soft light from above and reflections around the white studio', '灰棚的顶部柔光和四周反射': 'Soft light from above and reflections around the gray studio', '车轮下方的灯箱向上照明': 'A light box under the wheels shines upward', '风洞上方和两侧的灯带分别照明': 'Light strips above and on both sides of the tunnel', '摄影灯已关。': 'The photo lights are off.', '主灯和补光可在「布光」中调整。': 'Set the key and fill light under “Setup”.', '方位从正北顺时针计算。太阳降到山脊下方时，只剩天空的散射光。': 'Direction is measured clockwise from north. When the sun drops below the ridge, only the light from the sky remains.',
    '环境光': 'Ambient light', '灯箱': 'Light box', '风洞灯': 'Tunnel lights', '自然光': 'Daylight', '棚顶柔光和四周反射': 'Soft light from above and reflections around the studio', '台面向上发光': 'The table shines upward', '风洞顶部及两侧的灯带': 'Light strips on top and on both sides of the tunnel', '太阳直射、天空散射和地面反射': 'Direct sun, light from the sky and light from the ground', '主灯决定投影方向，补光提亮暗部。可单独摆放条形柔光箱': 'The key light sets the shadows, the fill light lifts the dark parts. The strip box can be placed on its own.',

    // sun
    '北': 'N', '东北': 'NE', '东': 'E', '东南': 'SE', '南': 'S', '西南': 'SW', '西': 'W', '西北': 'NW', '山后': 'behind the ridge', '山脊': 'on the ridge', '云后': 'behind clouds', '高位': 'high', '低位': 'low', '日光': 'daylight', '山脊 ': 'Ridge ', '日光已关': 'Sun off', '太阳位置': 'Sun position', '太阳方位': 'Direction', '太阳高度': 'Height', '将太阳放到镜头前的山脊上，切到低机位': 'Puts the sun on the ridge in front of the camera and lowers the camera', '逆光取景': 'Backlit view', '镜头眩光': 'Lens flare', '恢复本场景的太阳位置和初始镜头': 'Back to this scene’s own sun and camera',

    // parts
    '造型预览': 'Preview only', '曲柄牙盘组': 'Crankset', '曲柄牙盘材质': 'Crankset material', '近看': 'Close-up', '碳纤维': 'Carbon', '铝合金': 'Aluminum', '脚踏': 'Pedals', '未安装': 'Not fitted', '已安装': 'Fitted', '轮组 ': 'Wheels ', '轮组': 'Wheels', '轮贴': 'Wheel decals', '银标': 'Silver', '暗标': 'Dark', '拉丝银标': 'Brushed silver decals', '胎边': 'Sidewall', '黑边胎': 'Black', '黄边胎': 'Tan', '胎宽': 'Tire width', '仅预览外观，适配以实车为准': 'Looks only. Check fit on the bike.', '胎纹': 'Tread', '光头胎': 'Slick', '点点胎': 'Dotted', '齿胎': 'Knobby',
    '水壶架与电池': 'Bottle cages and battery', '下管架': 'Down tube', '立管架': 'Seat tube', '安装时一并装上立管架': 'Comes with the seat tube cage', '水壶电池': 'Battery', '车包与货架': 'Bags and racks', '车包': 'Bags', '全部卸下': 'Remove all', '上管包': 'Top tube', '上管下挂包': 'Frame bag', '坐垫尾包': 'Saddle bag', '车头包': 'Bar bag', '前叉双包': 'Fork bags', '前货架': 'Front rack', '上管包对准双孔 · 前叉三孔固定示意': 'Top tube bag on two mounts, fork bags on three. For illustration.', '前叉采用束带固定示意': 'Fork bags held with straps. For illustration.',
    '分组': ' groups', '轮组与轮胎': 'Wheels', '传动': 'Drive', '装载': 'Bags', '码表与灯': 'Devices', '码表与车灯': 'Bike computer and lights', '码表': 'Bike computer', '车头灯': 'Front light', '车尾灯': 'Rear light', '前灯': 'front light', '码表和前灯': 'computer and front light', '未亮': 'Off', '关灯': 'Turn off', '开灯': 'Turn on',
    '装码表或前灯会卸下车头包': 'Fitting the computer or front light takes off the bar bag', '装尾灯会卸下坐垫尾包': 'Fitting the rear light takes off the saddle bag', '装车头包会卸下': 'Fitting the bar bag takes off the ', '装坐垫尾包会卸下尾灯': 'Fitting the saddle bag takes off the rear light', '切回整车可查看已装配件。': 'Switch back to the whole bike to see the fitted parts.', '配件和支架仅供预览，实车适配请另行确认。': 'Parts and mounts are a preview. Check the fit on the real bike.', '前伸支架上方': 'On the out-front mount', '前伸支架下方': 'Under the mount', '座管后侧': 'Behind the seatpost',

    // camera
    '停止运镜': 'Stop move', '取景': 'Framing', '特写': 'Close-ups', '滤镜': 'Filters', '运镜': 'Moves', '焦段': 'Lens', '焦段，8至600mm': 'Focal length, 8 to 600 mm', '切换变焦时是否移动相机': 'Choose whether the camera moves when you zoom', '保持构图': 'Keep framing', '固定机位': 'Fixed camera', '鱼眼': 'Fisheye', '默认': 'Default', '拖动旋转镜头，点轴端对齐': 'Drag to turn the camera, tap an axis end to align', '视角 · 拖动坐标轴': 'View · drag the axes', '正侧': 'Side', '反侧': 'Far side', '前斜': 'Front ¾', '后斜': 'Rear ¾', '前': 'Front', '上': 'Top', '后': 'Rear', '下': 'Bottom', '视图': ' view', '点车身对焦': 'Tap the bike to focus',
    '光圈': 'Aperture', '向右开大光圈，焦外更虚。最左端关闭虚化。': 'Move right for a wider aperture and a softer background. Far left turns the blur off.', '全清晰': 'All sharp', '自然光感': 'Natural glow', '让亮部的光轻轻散入相邻暗部，统一车与环境的明暗': 'Lets bright areas spill softly into the dark ones next to them, so the bike sits in its surroundings', '恢复原片并关闭镜头色散': 'Back to the original picture, color fringing off', '滤镜类型': 'Filter type', '原始画面': 'Original picture', '原片': 'None', '保留暗部的高光扩散': 'Highlight glow that keeps the shadows', '黑柔': 'Black mist', '柔和反差与薄雾': 'Softer contrast with a light haze', '白柔': 'White mist', '电影色调和高光横向拉丝': 'Film colors with horizontal streaks', '电影': 'Film', '强度': 'Amount', '滤镜强度': 'Filter amount', '黑柔强度': 'Black mist amount', '白柔强度': 'White mist amount', '横向拉丝': 'Streaks', '电影横向拉丝强度': 'Film streak amount', '镜头色散': 'Fringing', '镜头色散强度': 'Color fringing amount', '关': 'Off', '黄紫': 'Yellow/purple', '蓝橙': 'Blue/orange',
    '局部特写': 'Close-ups', '牙盘曲柄': 'Crankset', '电机': 'Motor', '后拨': 'Derailleur', '仪表': 'Display', '一体把': 'Handlebar', '手变': 'Shifters', '座管': 'Seatpost', '充电盖板': 'Charge port', '座管口': 'Seat tube', '座管夹': 'Seat clamp', '轮圈': 'Rim', '坐垫': 'Saddle', '水壶架': 'Bottle cage', '水纹章': 'Wave badge', '头管': 'Head tube', '上管': 'Top tube', '五通': 'BB shell',
    '自动运镜': 'Camera moves', '平移': 'Slide', '环绕': 'Orbit', '推近': 'Push in', '随机运镜': 'Random', '每镜时长': 'Time per shot', '8秒': '8 s', '秒': ' s', '拖动画面可切回手动。': 'Drag the picture to take over again.', '停止': 'Stop', '看整车': 'Whole bike', '看全车': 'Whole bike', '近看手变': 'Shifters', '骑手视角': 'Rider view', '近看车架': 'Frame close-up',

    // finishes
    '海洋': 'Ocean', '浅蓝白标': 'Light blue, white logo', '恒星': 'Star', '黑金': 'Black and gold', '冰川': 'Glacier', '碎冰银 · 蓝标': 'Cracked-ice silver, blue logo', '夜空': 'Night Sky', '黑色白标': 'Black, white logo', '月光': 'Moonlight', '珍珠白': 'Pearl white', '镜面银': 'Mirror', '银色蓝标': 'Silver, blue logo', '错位': 'Offset', '激流 · 碎冰': 'Rapids, cracked ice', '收束': 'Converge', '银流': 'Flow', '激流 · 银黑': 'Rapids, silver and black', '金银': 'Duo', '左金 · 右银': 'Gold left, silver right', '冲刷': 'Wash', '激流 · 银纹': 'Rapids, silver lines', '藏蓝': 'Navy', '深蓝车架 · 白前叉': 'Deep blue frame, white fork', '甲壳虫': 'Beetle', '深红转绿': 'Deep red to green', '自定义': 'Custom', '专属涂装': 'Your own finish', '配色预览': 'Color preview',

    // custom finish
    '自定义涂装': 'Custom finish', '车架与前叉': 'Frame and fork', '车把与把带': 'Bar and tape', '车把': 'Handlebar', '把带': 'Bar tape', '车把和把带配色': 'Handlebar and tape colors', '车把配色': 'Handlebar colors', '恢复原色': 'Original colors', '互换车架和前叉的整套涂装': 'Swap the finishes of frame and fork', '⇄ 互换': '⇄ Swap', '随机搭配车漆、标志和材质，点自定义继续调整': 'Mixes paint, logo and texture at random. Tap Custom to go on from there.', '随机': 'Random', '车漆': 'Paint', '标志': 'Logo', '肌理': 'Texture', '变色漆 · 第二色': 'Color shift · second color', '启用': 'On', '启用变色漆': ' color shift on', '交换双色': 'Swap colors', '金属度': 'Metal', '光泽度': 'Gloss', '无纹理': 'None', '拉丝': 'Brushed', '粗细': 'Size', '深浅': 'Depth', '哑光': 'Matte', '缎光': 'Satin', '亮光': 'Gloss', '金属': 'Metal', '镜面': 'Mirror',
    '纯色': 'Solid', '碎冰纹': 'Cracked ice', '平纹碳': 'Plain weave', '斜纹碳': 'Twill weave', '编织碳': 'Woven carbon', '锻造碳': 'Forged carbon', '手刷纹': 'Brush strokes', '金属拉丝': 'Brushed metal', ' · 变色漆': ' · color shift', ' · 拼色': ' · two-tone', '上次配色': 'Last colors', '套用': 'Use ', '选色': ' (color)', '色值': ' (hex)', '回到开始时的颜色': 'Back to the starting color', '撤销这次选色': 'Undo this color', '十六进制色值': 'Hex color', '确定': 'OK', '饱和度与明度，左右调饱和度，上下调明度': 'Saturation and brightness: left and right for saturation, up and down for brightness', '饱和度': 'Saturation ', '%，明度': '%, brightness ', '色相': 'Hue',

    // still pictures, for devices without WebGL 2
    '固定预览 · 完整交互需 WebGL 2': 'Still preview. Full controls need WebGL 2', '固定预览 · 刷新可重试载入三维模型': 'Still preview. Reload to try the 3D model again', '固定预览 · 风洞模拟需 WebGL 2': 'Still preview. The wind tunnel needs WebGL 2', '外景定机位 · 自由运镜需 WebGL 2': 'Fixed view. Moving the camera needs WebGL 2', '固定预览 · 三维交互需 WebGL 2': 'Still preview. 3D needs WebGL 2', '固定预览 · 自由旋转和自定义涂装需 WebGL 2': 'Still preview. Turning and custom finishes need WebGL 2',
    '局部图': 'Details', '上一张': 'Previous', '下一张': 'Next', '曲柄与牙盘': 'Crank and chainring', '飞轮与后拨': 'Cassette and derailleur', '碟片与后轴': 'Rotor and rear axle', '手变与把带': 'Shifters and bar tape', '把立与头管': 'Stem and head tube', '电机与护盖': 'Motor and cover', '后下叉与传动': 'Chainstay and drivetrain', '前叉与前轴': 'Fork and front axle', '整车左侧': 'Left side of the bike', '零件拆分': 'Parts apart', '切换曲柄牙盘组': 'Change the crankset'
  };
  // labels that read differently in the page itself
  var PAGE = { '补光': 'Fill', '选色': 'Color picker' };
  // names inside the 3D model and messages for developers; the characters on the border gate belong there
  var KEEP = /^(中华人民共和国|随车配件|车把配件|座管配件|前伸支架|内六角|码表外壳|前灯灯体|座管抱箍|镜内散射|云南程海 · 湖面|太阳|塔什库尔干河 · 浅滩与急流|临海 · 松[干针]|光线追踪回退|.*(错误|损坏|不完整|不可用|未同步|未载入|未完整载入|已更换|不全)|无效的资源|缺少场景预览)$/;
  // pieces that need more than a new label: [as it stands, English]
  var FIX_PAGE = [['aria-pressed="true">关闭<', 'aria-pressed="true">Off<'], ['lang="zh-CN"', 'lang="en"'], ['https://cosmosebike.com/products/vapor/studio/', 'https://cosmosebike.com/en/products/vapor/studio/']];
  var FIX_CODE = [['"无纹理","碎冰纹","平纹碳","斜纹碳","编织碳","锻造碳","手刷纹","拉丝"', '"None","Ice","Plain","Twill","Woven","Forged","Brush","Lines"'], ['?"关闭":"打开")+', '?"Turn off ":"Turn on ")+'], ['"。"', '". "'], ['join("，")+". "', 'join(". ")+"."'], ['"mm，"', '" mm, "'], ['.toFixed(1)+"m/s"', '.toFixed(1)+" m/s"'], [/\b(\w+)\+(\w+)\+"(选色|色值)"/g, '$1+" "+$2.toLowerCase()+"$3"'], ['?"码表":"前灯")', '?"computer":"front light")'], ['aria-label="安装\'', 'aria-label="Install \''], ['aria-label="点亮\'', 'aria-label="Turn on \''], ['aria-label="近看\'', 'aria-label="Close-up of \'']];
  var CSS = [
    '#studio40 #brand span{letter-spacing:.03em}#studio40 #models #explode{letter-spacing:.01em}',
    '#studio40 #editor .kitBlock .choice.opts button{font-size:12.5px;padding-inline:4px}#studio40 #editor #effects37 #fringe37 button{flex:0 0 auto;padding-inline:8px}',
    '@media(orientation:portrait){#studio40 #info{white-space:normal;text-wrap:balance}}',
    '@media(orientation:landscape) and (max-width:1100px){#studio40 nav #full::after{content:none}}',
    '@media(orientation:portrait) and (max-width:480px){#studio40 #paints button{font-size:clamp(9px,2.56vw,11px);letter-spacing:-.02em}}',
    '@media(orientation:landscape) and (max-height:610px){#studio40 #paints button{font-size:10px}#studio40 #editor .bankrow35 button{font-size:12.5px;white-space:nowrap}}',
    '@media(max-width:480px),(max-height:610px){#studio40 #editor #atelier .finish20 button{font-size:10.5px;letter-spacing:-.03em}}'
  ].join('');

  var HAN = /[\u4e00-\u9fff]/g, EDGE = /[<>"'`\\\n]/, left = [];
  function put(s, own) {
    var k = own[s] !== undefined ? own[s] : ALL[s];
    if (k !== undefined) return k;
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s); k = own[m[2]] !== undefined ? own[m[2]] : ALL[m[2]];
    if (k !== undefined) return m[1] + k + m[3];
    if (!KEEP.test(m[2])) left.push(m[2]);
    return s;
  }
  function english(text, own, fixes) {
    fixes.forEach(function (f) { text = f[0].exec ? text.replace(f[0], f[1]) : text.split(f[0]).join(f[1]); });
    text = text.replace(/(["'`(])\.\//g, '$1' + HOME).replace(/(["'])\/products\/(?!vapor\/studio)/g, '$1/en/products/');
    var out = '', last = 0, m; HAN.lastIndex = 0;
    while ((m = HAN.exec(text))) {
      var a = m.index, b = a + 1;
      while (a > last && !EDGE.test(text[a - 1])) a--;
      while (b < text.length && !EDGE.test(text[b])) b++;
      out += text.slice(last, a) + put(text.slice(a, b), own); last = HAN.lastIndex = b;
    }
    return out + text.slice(last);
  }
  function get(u) { return fetch(u).then(function (r) { if (!r.ok) throw Error(r.status + ' ' + u); return r.text(); }); }

  w.studioEn = { left: left };
  var page, code;
  get(HOME).then(function (t) {
    var tag = /<script src="\.\/(studio\.js[^"]*)"[^>]*><\/script>/.exec(t); if (!tag) throw Error('no studio script');
    page = english(t.replace(tag[0], ''), PAGE, FIX_PAGE).replace('</head>', '<style>' + CSS + '</style></head>');
    return get(HOME + tag[1]);
  }).then(function (t) {
    code = URL.createObjectURL(new Blob([english(t, {}, FIX_CODE)], { type: 'text/javascript;charset=utf-8' }));
    d.open(); d.write(page); d.close();
    var s = d.createElement('script'); s.src = code; s.onload = function () { URL.revokeObjectURL(code); }; d.body.appendChild(s);
  }).catch(function (e) {
    if (w.console) console.warn('studio', e.message);
    d.getElementById('say').hidden = true; d.getElementById('sorry').hidden = false;
  });
})(window, document);
