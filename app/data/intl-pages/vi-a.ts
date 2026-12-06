/**
 * Vietnamese pages of BurnerProxy, part A: buying, the three pools, rotation,
 * SOCKS5, IPv4, price per GB, changing IP and Telegram. Figures come from vi-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B } from './vi-util'

export const VI_A: IntlPage[] = [
  {
    market: 'vi',
    slug: 'mua-proxy',
    group: 'home',
    nav: 'Mua proxy',
    pool: 'datacenter',
    keywords: ['mua proxy', 'mua proxy nước ngoài', 'proxy api', 'proxy tốt nhất', 'proxy ẩn danh', 'mua proxy ẩn danh', 'proxy crypto', 'proxy reseller', 'proxy không kyc', 'mua proxy bằng usdt', 'mua proxy bằng crypto', 'proxy thanh toán crypto'],
    title: 'Mua proxy: trả theo GB, chỉ cần email | BurnerProxy',
    description: `Mua proxy dân cư, 4G hoặc datacenter trên một ví. Đăng ký chỉ cần email, nạp bằng crypto từ ${C} hoặc thẻ từ ${K}, chỉ trả cho số GB đã dùng.`,
    h1: 'Mua proxy theo GB: một ví, ba loại IP, chỉ cần email',
    lead: `BurnerProxy bán proxy tính theo dung lượng. Bạn nạp tiền vào ví tính bằng đô la, mở dòng proxy ở bất kỳ loại nào trong ba loại, dùng xong thì bỏ đó. Không có gói tháng, không có gia hạn, số dư không hết hạn.`,
    sections: [
      {
        h2: 'Mua proxy ở đây diễn ra thế nào',
        html: `<ol>
<li>Tạo tài khoản bằng email và mật khẩu. Không cần thêm gì khác.</li>
<li>Nạp ví bằng crypto từ ${C} hoặc bằng thẻ từ ${K}. Lần nạp đầu tiên được cộng thêm ${B} tín dụng.</li>
<li>Mở một dòng proxy trong bảng điều khiển, chọn quốc gia và kiểu IP.</li>
<li>Chép máy chủ, cổng, tên đăng nhập và mật khẩu vào công cụ của bạn.</li>
</ol>
<p>Mỗi dòng chạy qua HTTP, HTTPS và SOCKS5, đăng nhập bằng tên và mật khẩu. Không cần khai báo IP máy của bạn, và số kết nối chạy cùng lúc không bị giới hạn.</p>`,
      },
      {
        h2: 'Ba loại proxy trên cùng một ví',
        html: `<ul>
<li><strong><a href="/vi/proxy-dan-cu">Proxy dân cư</a></strong>: IP của kết nối gia đình, từ ${R} mỗi GB.</li>
<li><strong><a href="/vi/proxy-4g">Proxy 4G và 5G</a></strong>: IP của mạng di động, từ ${M} mỗi GB.</li>
<li><strong><a href="/vi/proxy-datacenter">Proxy datacenter</a></strong>: IP của máy chủ, từ ${D} mỗi GB.</li>
</ul>
<p>Đây là mức giá thấp nhất của từng loại. Giá mỗi GB giảm dần khi lần nạp của bạn lớn hơn, và mức đã đạt không tăng trở lại. Bảng đầy đủ nằm trong bảng điều khiển sau khi đăng ký. Bạn muốn hiểu cách tính tiền trước thì đọc <a href="/vi/gia-proxy">giá proxy theo GB</a>.</p>
<p>Tổng cộng có hơn 26 triệu IP ở hơn 180 quốc gia. Ai cần mua proxy nước ngoài chỉ việc chọn quốc gia lúc mở dòng. Với dân cư, nhiều nơi còn chọn được cả thành phố.</p>`,
      },
      {
        h2: 'Proxy không KYC: đăng ký chỉ bằng email',
        html: `<p>Khi tìm proxy không kyc, điều bạn cần biết là: chúng tôi không hỏi giấy tờ ở bất kỳ mức nạp nào. Không ảnh thẻ căn cước, không ảnh chân dung, không số điện thoại. Email và mật khẩu là đủ.</p>
<p>Chúng tôi lưu email, số GB đã dùng trên mỗi dòng và các lần nạp. Chúng tôi không lưu trang web bạn đã mở hay nội dung đã truyền. Đó là cách chúng tôi hiểu chữ "ẩn danh" ở đây: ít dữ liệu về bạn, không phải lời hứa tuyệt đối.</p>`,
      },
      {
        h2: 'Proxy ẩn danh và thanh toán bằng crypto',
        html: `<p>Ai tìm proxy ẩn danh thường muốn trả tiền mà không để lộ nhiều thông tin. Với mua proxy ẩn danh theo cách này, ví nhận Bitcoin, Monero, USDT (TRC20 hoặc ERC20), Ethereum, Litecoin, USDC và Solana. Ví được giữ bằng đô la Mỹ.</p>
<p>Nếu bạn định mua proxy bằng USDT hay mua proxy bằng crypto nói chung, lần nạp tối thiểu là ${C}. Đây là kiểu proxy crypto đơn giản, và cũng là proxy thanh toán crypto đúng nghĩa: nạp, đợi mạng xác nhận, dòng proxy dùng được. Thẻ cũng được, từ ${K}, với xác thực 3-D Secure. Chúng tôi chỉ nhận thẻ hoặc crypto, không có cách thanh toán nào khác.</p>`,
      },
      {
        h2: 'Proxy tốt nhất là loại hợp với việc của bạn',
        html: `<p>Không có loại nào tốt nhất cho mọi việc. Cào dữ liệu khối lượng lớn thường hợp <a href="/vi/proxy-datacenter">datacenter</a> vì rẻ theo GB. Trang đòi IP nhà dân thì cần dân cư. Ứng dụng chỉ chấp nhận điện thoại thì cần 4G. Đổi loại lúc nào cũng được vì cả ba dùng chung ví.</p>
<p>Muốn IP đổi liên tục, xem <a href="/vi/proxy-xoay">proxy xoay</a>. Mới làm quen với khái niệm này, đọc <a href="/vi/proxy-la-gi">proxy là gì</a> trước.</p>`,
      },
      {
        h2: 'API và chương trình đại lý',
        html: `<p>Bảng điều khiển làm được gì thì API làm được nấy, nên proxy api ở đây không phải bản rút gọn. Có thể mở dòng, xem dung lượng và nạp ví bằng script. Chương trình proxy reseller dành cho người bán lại cho khách của mình. Hỏi chi tiết qua phiếu hỗ trợ trong bảng điều khiển, trả lời bằng tiếng Anh.</p>`,
      },
    ],
    faqs: [
      { q: 'Mua proxy ở đây có cần giấy tờ không?', a: 'Không. Chỉ cần email và mật khẩu, ở bất kỳ mức nạp nào. Chúng tôi không hỏi căn cước, ảnh chân dung hay số điện thoại.' },
      { q: 'Tôi trả tiền theo kiểu gì?', a: `Bằng crypto từ ${C} mỗi lần nạp hoặc bằng thẻ từ ${K}. Không có phương thức nào khác.` },
      { q: 'Có gói tháng hoặc gia hạn tự động không?', a: 'Không. Bạn trả cho từng GB đã dùng. Số dư không hết hạn và không có gì tự gia hạn.' },
      { q: 'Tôi có chọn được quốc gia khi mua proxy nước ngoài không?', a: 'Có. Quốc gia chọn được ở cả ba loại. Thành phố chọn được ở loại dân cư tại những nơi pool có phủ.' },
      { q: 'IP có thuộc riêng về tôi không?', a: `Không. IP lấy từ pool dùng chung. Tên đăng nhập và mật khẩu là của riêng bạn, còn phiên sticky giữ một IP tối đa ${S} phút.` },
      { q: 'Bạn lưu những gì về tôi?', a: 'Email, số GB đã dùng trên từng dòng và các lần nạp. Trang web bạn truy cập và nội dung truyền đi không được lưu.' },
      { q: 'Hỗ trợ bằng ngôn ngữ nào?', a: 'Phiếu hỗ trợ trong bảng điều khiển, do người thật trả lời, bằng tiếng Anh.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-dan-cu',
    group: 'residential',
    nav: 'Proxy dân cư',
    pool: 'residential',
    keywords: ['proxy dân cư', 'mua proxy dân cư', 'proxy dân cư là gì'],
    title: 'Proxy dân cư: mua theo GB, IP xoay | BurnerProxy',
    description: `Proxy dân cư là IP của kết nối gia đình thật. Mua proxy dân cư từ ${R} mỗi GB, chọn quốc gia hoặc thành phố, xoay IP mỗi yêu cầu, chỉ cần email.`,
    h1: 'Proxy dân cư: IP của kết nối gia đình, tính tiền theo GB',
    lead: `Proxy dân cư cho bạn ra mạng bằng địa chỉ IP của kết nối gia đình, không phải địa chỉ của máy chủ. Trang web thấy một người dùng bình thường ở quốc gia bạn chọn. Giá từ ${R} mỗi GB, chỉ trả cho dung lượng đã chạy qua.`,
    sections: [
      {
        h2: 'Proxy dân cư là gì?',
        html: `<p>Proxy dân cư là loại proxy mà địa chỉ IP thuộc về nhà mạng cấp cho hộ gia đình. Khi bạn gửi yêu cầu qua nó, trang đích thấy IP đó thay vì IP thật của bạn. Đối với trang web, nó trông như một người ở nhà đang lướt web.</p>
<p>Khác biệt chính với <a href="/vi/proxy-datacenter">proxy datacenter</a> nằm ở nguồn IP. Địa chỉ datacenter thuộc về trung tâm dữ liệu và nhiều trang nhận ra điều đó. Địa chỉ dân cư thuộc về nhà mạng dân dụng nên ít bị đối xử như lưu lượng của máy chủ.</p>`,
      },
      {
        h2: 'Khi nào nên chọn dân cư',
        html: `<ul>
<li>Kiểm tra giá, kết quả tìm kiếm hoặc quảng cáo như người dùng ở một quốc gia khác.</li>
<li>Thu thập dữ liệu từ trang chặn lưu lượng của máy chủ.</li>
<li>Kiểm thử trang web hoặc ứng dụng từ nhiều nơi mà không cần ở đó.</li>
</ul>
<p>Proxy không mã hóa lưu lượng và không đổi dấu vân tay của trình duyệt. Nó chỉ áp dụng cho chương trình bạn cài nó vào, nên đây không phải VPN. Nếu việc của bạn cần phone thật, hãy xem <a href="/vi/proxy-4g">proxy 4G</a>.</p>`,
      },
      {
        h2: 'Mua proxy dân cư: các bước',
        html: `<ol>
<li>Tạo tài khoản chỉ bằng email, rồi nạp ví: crypto từ ${C} hoặc thẻ từ ${K}.</li>
<li>Mở một dòng dân cư, chọn quốc gia, và thành phố nếu pool có.</li>
<li>Chọn xoay hoặc phiên sticky, rồi chép thông tin đăng nhập.</li>
</ol>
<p>Giá bắt đầu từ ${R} mỗi GB và giảm khi lần nạp của bạn lớn hơn. Dung lượng được trừ theo thực tế, không có phí thuê hay phí tháng. Chi tiết cách tính ở trang <a href="/vi/gia-proxy">giá proxy</a>.</p>`,
      },
      {
        h2: 'Xoay IP hay giữ một IP',
        html: `<p>Hai chế độ cùng giá và chọn riêng cho từng danh sách. Ở chế độ xoay, mỗi yêu cầu ra bằng một IP mới. Ở chế độ sticky, bạn giữ cùng một IP từ 1 phút đến ${S} phút, hợp với những việc cần đăng nhập rồi làm nhiều bước liên tiếp. Cách hoạt động nằm ở <a href="/vi/proxy-xoay">proxy xoay</a>.</p>
<p>IP lấy từ pool dùng chung, nên chúng tôi không hứa một địa chỉ thuộc riêng bạn.</p>`,
      },
      {
        h2: 'Quốc gia và thành phố',
        html: `<p>Pool dân cư phủ hơn 180 quốc gia. Quốc gia chọn được ở mọi dòng. Thành phố chọn được khi pool của quốc gia đó có phủ, và ở thị trấn nhỏ có thể chỉ còn rất ít IP rảnh vào một thời điểm. Việc lớn nên chọn cả quốc gia hoặc thành phố lớn.</p>
<p>Cần IP trong nước, xem <a href="/vi/proxy-viet-nam">proxy Việt Nam</a>. Cần thị trường khác, có <a href="/vi/proxy-my">proxy Mỹ</a> và <a href="/vi/proxy-nhat-ban">proxy Nhật Bản</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy dân cư là gì, nói ngắn gọn?', a: 'Là proxy cho bạn ra mạng bằng IP của một kết nối gia đình. Trang web thấy IP đó thay vì IP thật của bạn.' },
      { q: 'Mua proxy dân cư tốn bao nhiêu?', a: `Từ ${R} mỗi GB. Giá giảm theo lần nạp lớn nhất của bạn và không tăng lại khi đã đạt mức đó.` },
      { q: 'Có gói thuê theo tháng không?', a: 'Không. Bạn không thuê theo kỳ nào. Nạp ví, dùng bao nhiêu trừ bấy nhiêu, số dư không hết hạn.' },
      { q: 'Tôi có chọn được thành phố không?', a: 'Có ở những nơi pool dân cư phủ tới. Thị trấn nhỏ có thể ít IP rảnh trong một thời điểm.' },
      { q: 'Trình duyệt dùng được SOCKS5 có mật khẩu không?', a: 'Chrome và Firefox không đăng nhập được vào SOCKS5 bằng mật khẩu. Trong trình duyệt hãy dùng cổng HTTP của cùng dòng, cổng hiện cạnh mỗi dòng trong bảng điều khiển.' },
      { q: 'Proxy dân cư có phải VPN không?', a: 'Không. Proxy chỉ áp dụng cho chương trình đã cài nó, không mã hóa lưu lượng và không đổi dấu vân tay của trình duyệt.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-4g',
    group: 'mobile',
    nav: 'Proxy 4G',
    pool: 'mobile',
    keywords: ['proxy 4g', 'proxy xoay 4g', 'proxy mobile', 'proxy 5g', 'proxy 4g xoay', 'mua proxy 4g', 'proxy mobile 4g', 'proxy di động', 'proxy 4g nước ngoài', 'proxy 4g là gì'],
    title: 'Proxy 4G, 5G xoay IP theo GB | BurnerProxy',
    description: `Proxy 4G và 5G dùng IP của mạng di động thật. Mua proxy 4G từ ${M} mỗi GB, xoay IP mỗi yêu cầu hoặc giữ phiên, nạp bằng crypto hoặc thẻ.`,
    h1: 'Proxy 4G và 5G: IP của mạng di động, trả theo GB',
    lead: `Proxy 4G đưa lưu lượng của bạn ra mạng bằng IP của nhà mạng di động. Với những dịch vụ chỉ tin điện thoại, đây là loại IP phù hợp. Giá từ ${M} mỗi GB, không có thuê bao, bạn chỉ trả cho dung lượng đã chạy.`,
    sections: [
      {
        h2: 'Proxy 4G là gì?',
        html: `<p>Nếu bạn đang hỏi proxy 4g là gì: đó là proxy mà IP thoát ra thuộc dải địa chỉ của nhà mạng di động, loại IP mà điện thoại nhận khi vào mạng 4G hoặc 5G. Nhiều người gọi nó là proxy mobile hoặc proxy di động, cùng một thứ.</p>
<p>Mạng di động dùng chung một IP cho rất nhiều thuê bao, nên các trang web thường đối xử dịu hơn với những địa chỉ này. Chúng tôi không hứa kết quả nào cho từng trang cụ thể, vì mỗi trang có luật riêng.</p>`,
      },
      {
        h2: 'Proxy xoay 4G và phiên sticky',
        html: `<p>Với proxy xoay 4g, mỗi yêu cầu ra bằng một IP mới của pool. Bạn muốn đổi IP mà không phải làm gì thêm thì đây là chế độ cần chọn. Một số người gõ proxy 4g xoay, cũng là kiểu này.</p>
<p>Cần giữ nguyên IP khi làm nhiều bước liên tiếp thì chọn phiên sticky: cùng một IP từ 1 phút đến ${S} phút. Hai chế độ cùng giá. Phần giải thích đầy đủ nằm ở trang <a href="/vi/proxy-xoay">proxy xoay</a>.</p>`,
      },
      {
        h2: 'Mua proxy 4G: các bước',
        html: `<ol>
<li>Đăng ký bằng email, nạp ví bằng crypto từ ${C} hoặc thẻ từ ${K}.</li>
<li>Đợi ví có khoảng 1 GB tín dụng mobile. Đó là mức cần để mở dòng mobile mới.</li>
<li>Mở dòng, chọn quốc gia, chọn xoay hoặc sticky.</li>
<li>Dán thông tin đăng nhập của dòng vào ứng dụng hoặc script bạn dùng.</li>
</ol>
<p>Khi bạn muốn mua proxy 4g, hãy nhớ giá ${M} mỗi GB là mức thấp nhất và nó giảm theo lần nạp lớn. Bảng đầy đủ nằm trong bảng điều khiển.</p>`,
      },
      {
        h2: 'Proxy 5G và proxy mobile 4G khác nhau không',
        html: `<p>Với bạn, hầu như không. Cách viết proxy 5g và proxy mobile 4g chỉ nói về thế hệ mạng của nhà mạng. Bạn mở một dòng mobile và dùng nó theo cùng một cách, qua HTTP, HTTPS hoặc SOCKS5. Số kết nối chạy cùng lúc không bị giới hạn.</p>
<p>Chúng tôi không khẳng định từng IP nằm ở thế hệ mạng nào. Thứ bạn chọn là quốc gia và kiểu IP.</p>`,
      },
      {
        h2: 'Proxy 4G nước ngoài và trong nước',
        html: `<p>Pool mobile không có ở mọi quốc gia. Nơi nào có thì bạn chọn được quốc gia ngay khi mở dòng. Ai cần proxy 4g nước ngoài nên xem bảng điều khiển để biết quốc gia nào đang có pool mobile.</p>
<p>Cho IP trong nước, có trang riêng <a href="/vi/proxy-4g-viet-nam">proxy 4G Việt Nam</a>. Việc nào cần IP nhà dân thay vì điện thoại, xem <a href="/vi/proxy-dan-cu">proxy dân cư</a>. Việc cần tốc độ và khối lượng lớn, xem <a href="/vi/proxy-datacenter">proxy datacenter</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy 4G khác proxy dân cư ở đâu?', a: 'Proxy dân cư dùng IP của kết nối gia đình, proxy 4G dùng IP của mạng di động. Cả hai trả theo GB trên cùng một ví.' },
      { q: 'Giá proxy mobile là bao nhiêu?', a: `Từ ${M} mỗi GB, giảm khi lần nạp của bạn lớn hơn.` },
      { q: 'Vì sao cần có sẵn khoảng 1 GB tín dụng mobile?', a: 'Đó là điều kiện để mở dòng mobile mới. Sau khi mở, bạn dùng đến đâu trừ đến đó.' },
      { q: 'Proxy 4G có xoay được không?', a: `Có. Ở chế độ xoay, mỗi yêu cầu một IP mới. Ở chế độ sticky, IP được giữ từ 1 đến ${S} phút.` },
      { q: 'Quốc gia nào cũng có proxy 4G à?', a: 'Không. Pool mobile chỉ có ở một số quốc gia, và bảng điều khiển cho biết nơi nào đang có.' },
      { q: 'Có hứa kết quả với mạng xã hội hay ứng dụng cụ thể không?', a: 'Không. Mỗi dịch vụ có quy tắc riêng, và chúng tôi không đảm bảo kết quả trên bất kỳ trang nào.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-datacenter',
    group: 'datacenter',
    nav: 'Proxy datacenter',
    pool: 'datacenter',
    keywords: ['proxy datacenter', 'proxy datacenter là gì', 'mua proxy datacenter'],
    title: 'Proxy datacenter: trả theo GB, xoay IP | BurnerProxy',
    description: `Proxy datacenter dùng IP của máy chủ, hợp việc cần tốc độ và khối lượng lớn. Mua proxy datacenter từ ${D} mỗi GB, đăng ký chỉ bằng email.`,
    h1: 'Proxy datacenter: IP máy chủ cho việc cần tốc độ và khối lượng',
    lead: `Proxy datacenter là loại có giá thấp nhất trong ba pool, từ ${D} mỗi GB. IP thuộc về trung tâm dữ liệu, nên nó hợp với công việc nặng về dung lượng hơn là việc cần trông giống người dùng tại nhà.`,
    sections: [
      {
        h2: 'Proxy datacenter là gì?',
        html: `<p>Nhiều người hỏi proxy datacenter là gì khi thấy giá của nó thấp hơn hẳn các loại khác. Câu trả lời ngắn: IP của nó được cấp cho máy chủ đặt trong trung tâm dữ liệu, chứ không cấp cho hộ gia đình hay thuê bao di động.</p>
<p>Điều đó kéo theo hai hệ quả. Thứ nhất, kết nối thường nhanh và ổn định hơn. Thứ hai, nhiều trang nhận ra dải địa chỉ này là của máy chủ và có thể xử lý khác. Cần IP nhà dân thì chuyển sang <a href="/vi/proxy-dan-cu">proxy dân cư</a>, cần IP điện thoại thì xem <a href="/vi/proxy-4g">proxy 4G</a>.</p>`,
      },
      {
        h2: 'Việc nào hợp với datacenter',
        html: `<ul>
<li>Tải trang hoặc gọi API với số lượng lớn, nơi mỗi GB đều tính vào chi phí.</li>
<li>Kiểm thử từ xa, theo dõi giá, kiểm tra trang đích khi trang không soi kỹ nguồn IP.</li>
<li>Công cụ và script cần một đường ra mạng ổn định qua <a href="/vi/proxy-socks5">proxy SOCKS5</a> hoặc HTTP.</li>
</ul>
<p>Không có hứa hẹn về tốc độ cụ thể hay thời gian hoạt động. Hãy thử một lượng nhỏ trước khi chạy khối lượng lớn.</p>`,
      },
      {
        h2: 'Mua proxy datacenter: các bước',
        html: `<ol>
<li>Đăng ký bằng email và mật khẩu, không cần giấy tờ.</li>
<li>Nạp ví bằng crypto từ ${C} hoặc bằng thẻ từ ${K}. Lần nạp đầu có thêm ${B} tín dụng.</li>
<li>Tạo danh sách datacenter trong bảng điều khiển và chọn quốc gia.</li>
<li>Dán thông tin đăng nhập vào công cụ của bạn.</li>
</ol>
<p>Khi bạn mua proxy datacenter, giá ${D} mỗi GB là mức thấp nhất và giảm thêm theo lần nạp lớn. Không có gói thuê hay gia hạn, và số dư không hết hạn.</p>`,
      },
      {
        h2: 'Quốc gia, xoay và phiên sticky',
        html: `<p>Mức phủ datacenter theo quốc gia thay đổi và được hiện trực tiếp lúc bạn tạo danh sách, nên chúng tôi không hứa trước quốc gia cụ thể nào. Mở bảng điều khiển để xem nơi nào đang có.</p>
<p>Về kiểu IP: chế độ xoay đổi IP mỗi yêu cầu, phiên sticky giữ một IP từ 1 đến ${S} phút. Cả hai cùng giá. Muốn hiểu sâu hơn, đọc <a href="/vi/proxy-xoay">proxy xoay là gì</a>. Muốn so với giá của loại khác, xem <a href="/vi/gia-proxy">giá proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy datacenter rẻ hơn vì sao?', a: 'Vì IP đến từ máy chủ chứ không phải từ kết nối gia đình hay mạng di động. Đây là pool có giá mỗi GB thấp nhất của chúng tôi.' },
      { q: 'Proxy datacenter có xoay IP được không?', a: `Có. Xoay đổi IP mỗi yêu cầu, còn phiên sticky giữ một IP đến ${S} phút.` },
      { q: 'Tôi chọn được quốc gia nào?', a: 'Danh sách quốc gia datacenter thay đổi và hiện trực tiếp khi bạn tạo danh sách. Không có lời hứa trước về quốc gia cụ thể.' },
      { q: 'Dùng được qua giao thức nào?', a: 'HTTP, HTTPS và SOCKS5, đăng nhập bằng tên và mật khẩu. Không cần khai báo IP máy của bạn.' },
      { q: 'Tôi có bị ràng buộc bởi gói thuê không?', a: 'Không. Không có kỳ thuê, không có thuê bao. Nạp ví rồi dùng đến đâu trừ đến đó.' },
      { q: 'Có API để mua và quản lý tự động không?', a: 'Có. Bảng điều khiển làm được gì thì API làm được nấy.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-xoay',
    group: 'rotating',
    nav: 'Proxy xoay',
    keywords: ['proxy xoay', 'proxy xoay là gì', 'rotating proxy', 'backconnect proxy', 'sticky session', 'proxy sticky', 'proxy xoay ip', 'proxy seo', 'proxy cho seo'],
    title: 'Proxy xoay là gì: IP mới mỗi yêu cầu | BurnerProxy',
    description: `Proxy xoay đổi IP ở mỗi yêu cầu, hoặc giữ một IP tối đa ${S} phút bằng phiên sticky. Tính tiền theo GB, dân cư từ ${R}, đăng ký chỉ cần email.`,
    h1: 'Proxy xoay: IP mới ở mỗi yêu cầu, hoặc giữ một IP theo phiên',
    lead: `Proxy xoay là cổng duy nhất mà phía sau nó IP thay đổi liên tục. Bạn không phải tự đổi proxy giữa các yêu cầu, hệ thống làm việc đó. Muốn giữ một IP lâu hơn thì chuyển sang phiên sticky, cùng giá.`,
    sections: [
      {
        h2: 'Proxy xoay là gì?',
        html: `<p>Trả lời câu hỏi proxy xoay là gì: đó là một địa chỉ cổng cố định cho bạn dùng, còn IP thoát ra phía sau thì đổi theo từng yêu cầu. Bạn cấu hình một lần với một máy chủ, một cổng, một tên đăng nhập, và mỗi lần gửi yêu cầu, trang đích thấy một IP khác.</p>
<p>Người kỹ thuật gọi kiểu này là rotating proxy, hoặc backconnect proxy vì bạn kết nối vào cổng, còn cổng nối ngược ra pool IP. Cách gọi nào cũng chỉ về cùng một cơ chế.</p>`,
      },
      {
        h2: 'Xoay IP và phiên sticky',
        html: `<p>Mỗi danh sách bạn tạo chọn một trong hai chế độ, cùng giá:</p>
<ul>
<li><strong>Xoay</strong>: proxy xoay ip theo từng yêu cầu. Hợp với việc gửi nhiều yêu cầu độc lập, như thu thập dữ liệu hoặc kiểm tra giá.</li>
<li><strong>Sticky session</strong>: giữ cùng một IP từ 1 phút đến ${S} phút. Hợp với việc cần đăng nhập rồi làm nhiều bước liên tiếp.</li>
</ul>
<p>Proxy sticky không có nghĩa là IP của riêng bạn. IP vẫn lấy từ pool dùng chung và hết phiên thì được thả lại. Tên đăng nhập và mật khẩu mới là thứ riêng của bạn.</p>`,
      },
      {
        h2: 'Proxy xoay chạy trên loại IP nào',
        html: `<p>Cả ba pool đều xoay được: <a href="/vi/proxy-dan-cu">dân cư</a> từ ${R} mỗi GB, <a href="/vi/proxy-4g">mobile</a> từ ${M}, <a href="/vi/proxy-datacenter">datacenter</a> từ ${D}. Giá giảm khi lần nạp của bạn lớn hơn. Chọn loại theo việc bạn làm, không theo giá.</p>
<p>Muốn mua ngay loại dân cư để thu thập dữ liệu, sang trang <a href="/vi/mua-proxy-xoay">mua proxy xoay</a>. Muốn biết cách đổi IP trong việc hằng ngày, đọc <a href="/vi/doi-ip">đổi IP</a>.</p>`,
      },
      {
        h2: 'Proxy cho SEO: dùng thế nào cho đúng',
        html: `<p>Những người tìm proxy seo thường muốn xem kết quả tìm kiếm hoặc trang đích như người ở nước khác. Với proxy cho seo, bạn chọn quốc gia lúc mở dòng, rồi xoay để mỗi lần kiểm tra ra bằng một IP khác. Chúng tôi không hứa gì về thứ hạng. Proxy chỉ giúp bạn nhìn thấy trang từ một nơi khác.</p>
<p>Thực tế, nhiều bước kiểm tra nhỏ tốn rất ít GB, nên trả theo dung lượng thường hợp với kiểu việc này.</p>`,
      },
      {
        h2: 'Cách tính tiền và giới hạn',
        html: `<p>Bạn trả theo GB đã chạy qua. Không có gói tháng, không gia hạn. Không có giới hạn số kết nối chạy cùng lúc, nhưng cũng không có gói không giới hạn dung lượng: mỗi GB đều được đo. Đọc thêm ở <a href="/vi/gia-proxy">giá proxy</a> trước khi nạp.</p>
<p>Thiết lập trên máy hoặc trình duyệt được hướng dẫn ở <a href="/vi/cai-dat-proxy">cài đặt proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy xoay khác proxy thường ở đâu?', a: 'Proxy thường giữ một IP. Proxy xoay có một cổng cố định nhưng IP phía sau đổi ở mỗi yêu cầu.' },
      { q: 'Rotating proxy và backconnect proxy có giống nhau không?', a: 'Trong cách dùng hằng ngày, có. Cả hai nói về một cổng cho bạn kết nối, còn IP thoát ra được xoay từ pool phía sau.' },
      { q: 'Sticky session giữ IP bao lâu?', a: `Từ 1 phút đến ${S} phút, chọn cho từng danh sách. Cùng giá với chế độ xoay.` },
      { q: 'Proxy xoay có hợp để làm SEO không?', a: 'Hợp để xem trang và kết quả tìm kiếm từ một quốc gia khác. Chúng tôi không hứa về thứ hạng hay kết quả trên bất kỳ trang nào.' },
      { q: 'Có gói xoay không giới hạn không?', a: 'Không. Mọi GB đều được đo và tính tiền, không có gói không giới hạn.' },
      { q: 'Tôi chọn quốc gia cho proxy xoay được không?', a: 'Có, ở cả ba pool. Thành phố chọn được ở dân cư tại những nơi pool phủ tới.' },
    ],
  },
  {
    market: 'vi',
    slug: 'mua-proxy-xoay',
    group: 'rotating-buy',
    nav: 'Mua proxy xoay',
    pool: 'residential',
    keywords: ['mua proxy xoay', 'proxy dân cư xoay', 'proxy xoay dân cư', 'proxy cào dữ liệu', 'proxy cho scraping'],
    title: 'Mua proxy xoay dân cư, tính tiền theo GB | BurnerProxy',
    description: `Mua proxy xoay dân cư từ ${R} mỗi GB: IP mới ở mỗi yêu cầu, chọn quốc gia, nạp bằng crypto hoặc thẻ. Đăng ký chỉ cần email, không có gói tháng.`,
    h1: 'Mua proxy xoay dân cư: IP mới mỗi yêu cầu, trả theo GB',
    lead: `Trang này dành cho người đã biết mình cần gì: một cổng xoay chạy trên IP dân cư, tính tiền theo dung lượng. Đăng ký bằng email, nạp ví, mở dòng. Mức giá bắt đầu từ ${R} mỗi GB.`,
    sections: [
      {
        h2: 'Bạn nhận được gì khi mua proxy xoay',
        html: `<ul>
<li>Một cổng với máy chủ, cổng và tên đăng nhập, IP phía sau đổi ở mỗi yêu cầu.</li>
<li>Pool dân cư phủ hơn 180 quốc gia, chọn quốc gia lúc mở dòng.</li>
<li>HTTP, HTTPS và SOCKS5 trên cùng một dòng, số kết nối chạy cùng lúc không giới hạn.</li>
<li>Phiên sticky cùng giá nếu bạn muốn giữ IP đến ${S} phút.</li>
</ul>
<p>Nếu bạn chưa rõ cơ chế, đọc <a href="/vi/proxy-xoay">proxy xoay là gì</a> rồi quay lại.</p>`,
      },
      {
        h2: 'Proxy dân cư xoay và proxy xoay dân cư: cùng một thứ',
        html: `<p>Hai cách viết proxy dân cư xoay và proxy xoay dân cư chỉ là hai cách người ta gõ cùng một sản phẩm: IP của kết nối gia đình, đổi liên tục. Nếu bạn cần tìm hiểu riêng về nguồn IP, trang <a href="/vi/proxy-dan-cu">proxy dân cư</a> giải thích rõ hơn.</p>
<p>Còn nếu việc của bạn chịu được IP máy chủ và cần giảm chi phí theo GB, xem <a href="/vi/proxy-datacenter">proxy datacenter</a>.</p>`,
      },
      {
        h2: 'Proxy cào dữ liệu: ví dụ tính dung lượng',
        html: `<p>Người dùng proxy cào dữ liệu thường lo về chi phí, vì dung lượng cộng dồn nhanh. Một phép tính đơn giản: 20.000 trang, mỗi trang khoảng 150 KB, là khoảng 3 GB. Con số này chỉ để ước lượng, kích thước thật phụ thuộc vào từng trang, và hình ảnh hay script nặng làm nó tăng.</p>
<p>Vì bạn trả theo GB, hãy chặn tải hình ảnh nếu việc của bạn không cần chúng. Đo trên một lô nhỏ trước, rồi nhân lên. Giá mỗi GB bắt đầu từ ${R} và giảm khi lần nạp lớn hơn.</p>`,
      },
      {
        h2: 'Proxy cho scraping: dùng với script',
        html: `<p>Với proxy cho scraping, bạn chỉ cần một dòng cấu hình trong công cụ. Ví dụ kiểm tra nhanh bằng dòng lệnh, thay phần trong ngoặc bằng thông tin của dòng bạn:</p>
<pre><code>curl -x http://TÊN:MẬT_KHẨU@MÁY_CHỦ:CỔNG https://example.com</code></pre>
<p>Chạy hai lần liên tiếp ở chế độ xoay thì mỗi lần ra một IP khác. Thông tin đăng nhập và cổng hiện trong bảng điều khiển. Hướng dẫn cho từng chương trình ở <a href="/vi/cai-dat-proxy">cài đặt proxy</a>.</p>`,
      },
      {
        h2: 'Cách mua',
        html: `<ol>
<li>Đăng ký bằng email và mật khẩu, không giấy tờ ở bất kỳ mức nạp nào.</li>
<li>Nạp ví bằng crypto từ ${C} hoặc thẻ từ ${K}.</li>
<li>Mở dòng dân cư, chọn quốc gia, chọn chế độ xoay.</li>
</ol>
<p>Không có gói thuê, không có gia hạn, số dư không hết hạn. Muốn xem toàn cảnh các loại, quay về <a href="/vi/mua-proxy">mua proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Mua proxy xoay có phải trả theo tháng không?', a: 'Không. Bạn trả theo GB đã dùng. Không có kỳ thuê, không có gia hạn, số dư không hết hạn.' },
      { q: 'IP đổi sau bao lâu?', a: `Ở chế độ xoay, mỗi yêu cầu một IP mới. Ở chế độ sticky, IP giữ từ 1 đến ${S} phút.` },
      { q: 'Proxy xoay dân cư có chọn được thành phố không?', a: 'Có ở những nơi pool có phủ. Ở thị trấn nhỏ có thể ít IP rảnh trong một thời điểm.' },
      { q: 'Tôi dùng cho thu thập dữ liệu thì tốn bao nhiêu GB?', a: 'Phụ thuộc vào kích thước trang. Hãy đo trên một lô nhỏ, rồi nhân lên theo số trang bạn cần.' },
      { q: 'Có giới hạn số kết nối chạy cùng lúc không?', a: 'Không. Mọi dòng đều không giới hạn kết nối đồng thời.' },
      { q: 'Tôi cần gì để đăng ký?', a: 'Email và mật khẩu. Chúng tôi không hỏi giấy tờ hay số điện thoại.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-socks5',
    group: 'socks5',
    nav: 'Proxy SOCKS5',
    pool: 'datacenter',
    keywords: ['proxy socks5', 'mua proxy socks5', 'socks5 proxy', 'socks5 là gì', 'proxy http', 'proxy https', 'proxy socks5 dân cư', 'proxy socks5 xoay', 'proxy socks5 không kyc', 'socks5 và http'],
    title: 'Proxy SOCKS5: mua theo GB, xoay IP | BurnerProxy',
    description: `Mua proxy SOCKS5 trên mọi dòng: dân cư, 4G hoặc datacenter, cùng HTTP và HTTPS. Đăng nhập bằng tên và mật khẩu, trả theo GB từ ${D}.`,
    h1: 'Proxy SOCKS5: một dòng, ba giao thức, trả theo GB',
    lead: `Mọi dòng proxy ở BurnerProxy đều chạy qua SOCKS5, HTTP và HTTPS cùng lúc. Bạn không phải chọn giao thức khi mua. Chỉ chọn cổng phù hợp với chương trình đang dùng. Giá từ ${D} mỗi GB.`,
    sections: [
      {
        h2: 'SOCKS5 là gì?',
        html: `<p>Nếu bạn đang hỏi socks5 là gì: đó là giao thức proxy ở tầng thấp, chuyển tiếp gần như mọi loại kết nối TCP, không chỉ lưu lượng web. Vì vậy các chương trình nhắn tin, trình tải và công cụ tự viết thường dùng nó. Giao thức này hỗ trợ đăng nhập bằng tên và mật khẩu.</p>
<p>Còn HTTP và HTTPS là proxy dành cho lưu lượng web. Cả hai đều có trên dòng của bạn, nên không cần mua riêng.</p>`,
      },
      {
        h2: 'SOCKS5 và HTTP: chọn cái nào',
        html: `<p>Câu hỏi socks5 và http có một câu trả lời thực tế:</p>
<ul>
<li>Chương trình hỗ trợ SOCKS5 thì dùng SOCKS5, ví dụ ứng dụng nhắn tin hay công cụ dòng lệnh.</li>
<li>Trình duyệt thì dùng cổng HTTP, vì Chrome và Firefox không nhận SOCKS5 có mật khẩu.</li>
</ul>
<p>Cổng của từng giao thức hiện cạnh mỗi dòng trong bảng điều khiển. Nếu bạn dùng một proxy http hoặc proxy https với script, cùng dòng đó vẫn dùng được, không cần đổi gói.</p>`,
      },
      {
        h2: 'Mua proxy SOCKS5 theo loại IP',
        html: `<p>Khi mua proxy socks5, thứ bạn chọn thật ra là nguồn IP, vì giao thức đã có sẵn:</p>
<ul>
<li>Proxy socks5 dân cư: IP của kết nối gia đình, từ ${R} mỗi GB. Xem <a href="/vi/proxy-dan-cu">proxy dân cư</a>.</li>
<li>IP mạng di động, từ ${M} mỗi GB. Xem <a href="/vi/proxy-4g">proxy 4G</a>.</li>
<li>IP máy chủ, từ ${D} mỗi GB. Xem <a href="/vi/proxy-datacenter">proxy datacenter</a>.</li>
</ul>
<p>Nếu ai đó hỏi socks5 proxy khác gì loại thường, câu trả lời ở đây là không khác về giá: cùng một dòng, cùng tính theo GB.</p>`,
      },
      {
        h2: 'Proxy SOCKS5 xoay và đăng ký không KYC',
        html: `<p>Một dòng cho bạn chọn xoay hoặc sticky. Proxy socks5 xoay đổi IP ở mỗi yêu cầu, còn phiên sticky giữ một IP từ 1 đến ${S} phút. Chi tiết ở <a href="/vi/proxy-xoay">proxy xoay</a>.</p>
<p>Về proxy socks5 không kyc: đăng ký bằng email và mật khẩu, không có xác minh danh tính ở bất kỳ mức nạp nào. Bạn nạp bằng crypto từ ${C} hoặc thẻ từ ${K}.</p>`,
      },
      {
        h2: 'Chạy thử nhanh trên dòng lệnh',
        html: `<p>Kiểm tra một dòng SOCKS5 bằng curl, thay phần viết hoa bằng thông tin trong bảng điều khiển:</p>
<pre><code>curl --socks5-hostname TÊN:MẬT_KHẨU@MÁY_CHỦ:CỔNG https://example.com</code></pre>
<p>Cần hướng dẫn cho từng ứng dụng, xem <a href="/vi/cai-dat-proxy">cài đặt proxy</a>. Với Telegram có trang riêng: <a href="/vi/proxy-telegram">proxy Telegram</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'SOCKS5 là gì, và có khác HTTP không?', a: 'SOCKS5 chuyển tiếp nhiều loại kết nối hơn, không chỉ web. HTTP và HTTPS dành cho lưu lượng web. Cả ba có trên mỗi dòng.' },
      { q: 'Tôi có phải mua riêng cho từng giao thức không?', a: 'Không. Một dòng đã chạy qua SOCKS5, HTTP và HTTPS với cùng tên đăng nhập.' },
      { q: 'Vì sao Chrome không dùng được SOCKS5 có mật khẩu?', a: 'Chrome và Firefox không hỗ trợ đăng nhập SOCKS5 bằng mật khẩu. Trong trình duyệt hãy dùng cổng HTTP của cùng dòng.' },
      { q: 'Proxy SOCKS5 có xoay IP không?', a: `Có, tùy chế độ bạn chọn: xoay mỗi yêu cầu hoặc phiên sticky tối đa ${S} phút.` },
      { q: 'Giá proxy SOCKS5 là bao nhiêu?', a: `Không tính riêng cho giao thức. Bạn trả theo GB của loại IP: từ ${R} dân cư, từ ${M} mobile, từ ${D} datacenter.` },
      { q: 'Có cần khai báo IP máy của tôi không?', a: 'Không. Đăng nhập bằng tên và mật khẩu, không có danh sách IP cho phép.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-ipv4',
    group: 'ipv4',
    nav: 'Proxy IPv4',
    keywords: ['proxy ipv4', 'mua proxy ipv4'],
    title: 'Proxy IPv4 xoay: mua theo GB | BurnerProxy',
    description: `Mọi IP thoát ra của BurnerProxy đều là IPv4. Mua proxy IPv4 xoay từ ${D} mỗi GB, chọn dân cư, 4G hoặc datacenter, đăng ký chỉ cần email.`,
    h1: 'Proxy IPv4: mọi IP thoát ra đều là IPv4, xoay theo yêu cầu',
    lead: `Tất cả IP thoát ra từ pool của chúng tôi đều là IPv4, ở cả ba loại. Bạn không cần chọn phiên bản địa chỉ. Điều đáng chọn hơn là nguồn IP và chế độ xoay. Giá từ ${D} mỗi GB.`,
    sections: [
      {
        h2: 'Proxy IPv4 là gì',
        html: `<p>IPv4 là kiểu địa chỉ quen thuộc nhất, gồm bốn nhóm số ngăn bằng dấu chấm, ví dụ <code>203.0.113.25</code>. Khi ai đó nói proxy ipv4, họ muốn nói proxy mà địa chỉ bạn thấy ở đầu ra thuộc kiểu này. Với chúng tôi đó là mọi trường hợp.</p>
<p>Nhiều trang và dịch vụ vẫn kiểm tra theo IPv4 là chính, nên một proxy IPv4 ít gây bất ngờ khi bạn kết nối.</p>`,
      },
      {
        h2: 'Proxy IPv4 xoay nghĩa là gì',
        html: `<p>Một proxy ipv4 xoay là một cổng cố định, còn địa chỉ IPv4 phía sau thay đổi. Ở chế độ xoay, mỗi yêu cầu ra bằng một IPv4 mới từ pool. Ở chế độ sticky, bạn giữ cùng một IPv4 từ 1 phút đến ${S} phút rồi mới đổi.</p>
<p>IP lấy từ pool dùng chung, không phải địa chỉ thuộc riêng bạn. Bạn sở hữu thông tin đăng nhập, không sở hữu từng IP. Cách xoay được giải thích kỹ ở <a href="/vi/proxy-xoay">proxy xoay</a>.</p>`,
      },
      {
        h2: 'Mua proxy IPv4 theo nguồn IP',
        html: `<p>Khi bạn mua proxy ipv4, hãy chọn một trong ba nguồn:</p>
<ul>
<li><a href="/vi/proxy-dan-cu">Dân cư</a>: IPv4 của kết nối gia đình, từ ${R} mỗi GB.</li>
<li><a href="/vi/proxy-4g">Mobile</a>: IPv4 của mạng di động, từ ${M} mỗi GB.</li>
<li><a href="/vi/proxy-datacenter">Datacenter</a>: IPv4 của máy chủ, từ ${D} mỗi GB.</li>
</ul>
<p>Giá mỗi GB giảm khi lần nạp của bạn lớn hơn, và mức đã đạt không tăng lại. Không có gói thuê hay gia hạn.</p>`,
      },
      {
        h2: 'Cách bắt đầu',
        html: `<ol>
<li>Đăng ký bằng email và mật khẩu, không cần giấy tờ.</li>
<li>Nạp crypto từ ${C} hoặc thẻ từ ${K}.</li>
<li>Mở một dòng, chọn quốc gia và chế độ.</li>
<li>Dán máy chủ, cổng, tên và mật khẩu vào công cụ của bạn.</li>
</ol>
<p>Dòng chạy qua HTTP, HTTPS và SOCKS5, xem thêm ở <a href="/vi/proxy-socks5">proxy SOCKS5</a>. Cách thiết lập ở từng chương trình có trong <a href="/vi/cai-dat-proxy">cài đặt proxy</a>.</p>
<p>Bạn có thể kiểm tra địa chỉ đang ra bằng công cụ <a href="/vi/kiem-tra-proxy">kiểm tra proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy IPv4 là gì?', a: 'Là proxy mà địa chỉ ở đầu ra thuộc kiểu IPv4, bốn nhóm số ngăn bằng dấu chấm. Mọi IP thoát ra của chúng tôi đều là kiểu này.' },
      { q: 'Tôi có phải chọn phiên bản địa chỉ khi mua không?', a: 'Không. Mọi dòng đều ra bằng IPv4, nên chỉ còn việc chọn nguồn IP, quốc gia và chế độ.' },
      { q: 'Proxy IPv4 xoay đổi IP khi nào?', a: `Ở chế độ xoay là mỗi yêu cầu. Ở chế độ sticky là sau thời gian bạn đặt, từ 1 đến ${S} phút.` },
      { q: 'Giá mua proxy IPv4 là bao nhiêu?', a: `Tính theo GB của nguồn IP: từ ${R} dân cư, từ ${M} mobile, từ ${D} datacenter. Giá giảm theo lần nạp lớn.` },
      { q: 'Tôi có được một IP cố định cho riêng mình không?', a: 'Không. IP lấy từ pool dùng chung. Phiên sticky giữ một IP trong thời gian bạn đặt, rồi thả lại pool.' },
      { q: 'Thanh toán bằng gì?', a: 'Bằng crypto hoặc thẻ. Không có cách thanh toán nào khác.' },
    ],
  },
  {
    market: 'vi',
    slug: 'gia-proxy',
    group: 'per-gb',
    nav: 'Giá proxy',
    pool: 'datacenter',
    keywords: ['giá proxy', 'proxy giá rẻ', 'mua proxy giá rẻ', 'proxy xoay giá rẻ', 'thuê proxy giá rẻ', 'proxy dân cư giá rẻ', 'bảng giá proxy', 'giá thuê proxy', 'mua proxy xoay giá rẻ', 'proxy socks5 giá rẻ', 'giá proxy theo gb', 'proxy tính theo gb', 'proxy trả theo gb', 'proxy tính tiền theo gb'],
    title: 'Giá proxy theo GB: trả đúng phần đã dùng | BurnerProxy',
    description: `Giá proxy tính theo GB: dân cư từ ${R}, mobile từ ${M}, datacenter từ ${D}. Không thuê bao, không gia hạn, số dư không hết hạn, nạp từ ${C}.`,
    h1: 'Giá proxy theo GB: bạn chỉ trả cho phần đã dùng',
    lead: `Ở đây giá proxy không tính theo tháng hay theo số IP. Bạn nạp ví, và mỗi GB chạy qua dòng proxy bị trừ đúng bấy nhiêu. Giá mỗi GB giảm khi lần nạp của bạn lớn hơn. Dân cư từ ${R}, mobile từ ${M}, datacenter từ ${D}.`,
    sections: [
      {
        h2: 'Giá mỗi GB bắt đầu từ đâu',
        html: `<ul>
<li><strong><a href="/vi/proxy-dan-cu">Dân cư</a></strong>: từ ${R} mỗi GB.</li>
<li><strong><a href="/vi/proxy-4g">Mobile 4G và 5G</a></strong>: từ ${M} mỗi GB.</li>
<li><strong><a href="/vi/proxy-datacenter">Datacenter</a></strong>: từ ${D} mỗi GB.</li>
</ul>
<p>Đây là mức thấp nhất của từng loại. Mức bạn được hưởng phụ thuộc vào lần nạp lớn nhất của bạn: nạp nhiều hơn thì giá mỗi GB thấp hơn, và khi đã đạt một mức thì nó không tăng trở lại. Bảng đầy đủ nằm trong bảng điều khiển sau khi đăng ký, nên bạn thấy chính xác mình đang ở mức nào.</p>`,
      },
      {
        h2: 'Proxy giá rẻ nghĩa là gì ở đây',
        html: `<p>Nhiều người gõ proxy giá rẻ hay mua proxy giá rẻ khi họ thật ra muốn tránh trả cho phần mình không dùng. Chúng tôi không tự nhận là rẻ nhất, vì không thể kiểm chứng điều đó. Điều chúng tôi làm được là tính tiền theo GB thực tế.</p>
<p>Cách này hợp với việc dùng ít hoặc dùng thất thường: tháng nào không dùng thì không mất gì, và số dư vẫn còn đó vì nó không hết hạn.</p>`,
      },
      {
        h2: 'Proxy xoay giá rẻ, proxy dân cư giá rẻ, proxy SOCKS5 giá rẻ',
        html: `<p>Ba cụm này đều dẫn về cùng một cách tính. Một người tìm proxy xoay giá rẻ, mua proxy xoay giá rẻ, proxy dân cư giá rẻ hay proxy socks5 giá rẻ đều gặp cùng một điều: chọn loại IP, chọn xoay hoặc sticky, trả theo GB. Xoay và sticky cùng giá, và SOCKS5, HTTP, HTTPS có sẵn trên mọi dòng.</p>
<p>Muốn hiểu chế độ xoay, đọc <a href="/vi/proxy-xoay">proxy xoay</a>. Muốn mua dân cư xoay luôn, xem <a href="/vi/mua-proxy-xoay">mua proxy xoay</a>.</p>`,
      },
      {
        h2: 'Thuê proxy giá rẻ và giá thuê proxy: không có kỳ thuê',
        html: `<p>Người tìm thuê proxy giá rẻ hay giá thuê proxy thường quen với gói theo ngày hoặc theo tháng. Ở đây không có kiểu đó. Không có kỳ thuê, không có thuê bao, không có gì tự gia hạn. Nạp ví, dùng đến đâu trừ đến đó.</p>
<p>Cũng không có gói không giới hạn: mọi GB đều được đo, và đó là lý do giá minh bạch.</p>`,
      },
      {
        h2: 'Giá proxy theo GB, ví dụ và cách nạp',
        html: `<p>Với bảng giá proxy theo GB, bạn nên nghĩ theo dung lượng thay vì theo ngày. Một lô 3 GB là khoảng 20.000 trang với 150 KB mỗi trang. Bạn ước lượng dung lượng, nhân với giá mỗi GB của loại IP bạn chọn, và đó là chi phí.</p>
<p>Khi bạn dùng proxy tính theo gb, proxy trả theo gb hay proxy tính tiền theo gb, đây đều là một cách: dung lượng đo được trừ trực tiếp từ ví. Nạp bằng crypto từ ${C} hoặc bằng thẻ từ ${K}. Lần nạp đầu có thêm ${B} tín dụng. Đăng ký chỉ cần email, xem <a href="/vi/mua-proxy">mua proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Giá proxy ở đây bắt đầu từ bao nhiêu?', a: `Dân cư từ ${R}, mobile từ ${M}, datacenter từ ${D} mỗi GB. Đó là mức thấp nhất của từng loại.` },
      { q: 'Vì sao giá mỗi GB thay đổi?', a: 'Nó phụ thuộc vào lần nạp lớn nhất của bạn. Nạp lớn hơn thì giá mỗi GB thấp hơn, và mức đã đạt không tăng lại.' },
      { q: 'Có gói thuê theo ngày hoặc tháng không?', a: 'Không. Không có kỳ thuê, không thuê bao, không gia hạn. Bạn trả theo GB đã dùng.' },
      { q: 'Số dư có hết hạn không?', a: 'Không. Số dư giữ nguyên cho đến khi bạn dùng.' },
      { q: 'Có gói không giới hạn dung lượng không?', a: 'Không. Mọi GB đều được đo và tính tiền.' },
      { q: 'Nạp tối thiểu bao nhiêu?', a: `Crypto từ ${C} ở mọi lần nạp, thẻ từ ${K}. Không có cách thanh toán nào khác.` },
    ],
  },
  {
    market: 'vi',
    slug: 'doi-ip',
    group: 'change-ip',
    nav: 'Đổi IP',
    keywords: ['đổi ip', 'tool đổi ip', 'xoay ip', 'xoay ip tự động'],
    title: 'Đổi IP bằng proxy xoay, chọn quốc gia | BurnerProxy',
    description: `Cách đổi IP bằng proxy: proxy xoay cho IP mới ở mỗi yêu cầu, phiên sticky giữ một IP đến ${S} phút. Chọn quốc gia, trả theo GB, đăng ký bằng email.`,
    h1: 'Đổi IP bằng proxy xoay: IP mới ở mỗi yêu cầu',
    lead: `Muốn đổi IP cho một công cụ hay script, cách gọn nhất là để proxy làm thay. Proxy xoay cho IP mới ở mỗi yêu cầu, còn phiên sticky giữ một IP đến ${S} phút. Trang này giải thích cả hai.`,
    sections: [
      {
        h2: 'Đổi IP nghĩa là gì ở đây',
        html: `<p>Khi bạn đổi ip bằng proxy, chương trình của bạn vẫn chạy trên máy cũ, nhưng địa chỉ mà trang web thấy là địa chỉ của proxy. Đổi proxy hoặc để proxy tự đổi thì địa chỉ đó thay đổi theo. Máy và mạng của bạn thì giữ nguyên.</p>
<p>Điều này khác với một ứng dụng đổi địa chỉ cho cả thiết bị. Proxy chỉ áp dụng cho chương trình đã cài nó, không mã hóa lưu lượng và không phải VPN. Phần so sánh nằm ở <a href="/vi/proxy-la-gi">proxy là gì</a>.</p>`,
      },
      {
        h2: 'Xoay IP tự động bằng một cổng',
        html: `<p>Thay vì tự thay danh sách IP, bạn dùng một cổng xoay. Xoay ip tự động xảy ra ở phía chúng tôi: mỗi yêu cầu bạn gửi ra bằng một IP khác lấy từ pool. Bạn không phải viết thêm mã để đổi.</p>
<p>Cần IP ổn định trong lúc làm nhiều bước thì chọn phiên sticky. Cùng một IP được giữ từ 1 phút đến ${S} phút, rồi mới đổi. Hai chế độ cùng giá, tìm hiểu kỹ ở <a href="/vi/proxy-xoay">proxy xoay</a>.</p>`,
      },
      {
        h2: 'Tool đổi IP: cần gì trong tay',
        html: `<p>Người tìm tool đổi ip thường nghĩ đến một phần mềm riêng. Thực tế bạn chỉ cần thông tin đăng nhập của một dòng: máy chủ, cổng, tên và mật khẩu. Hầu hết công cụ đều có ô nhập proxy, và việc xoay đã nằm sẵn ở phía cổng.</p>
<p>Để thấy địa chỉ đang ra, bạn có thể thử bằng <code>curl</code>:</p>
<pre><code>curl -x http://TÊN:MẬT_KHẨU@MÁY_CHỦ:CỔNG https://api.ipify.org</code></pre>
<p>Chạy lệnh hai lần ở chế độ xoay và bạn thấy hai địa chỉ khác nhau. Còn nếu bạn chỉ muốn kiểm tra một proxy có sống không, dùng <a href="/vi/kiem-tra-proxy">kiểm tra proxy</a>.</p>`,
      },
      {
        h2: 'Chọn quốc gia và loại IP',
        html: `<p>IP mới có thể đến từ <a href="/vi/proxy-dan-cu">proxy dân cư</a>, từ mạng di động qua <a href="/vi/proxy-4g">proxy 4G</a>, hoặc từ máy chủ qua <a href="/vi/proxy-datacenter">proxy datacenter</a>. Quốc gia chọn được ở cả ba loại, và thành phố chọn được ở dân cư tại những nơi pool phủ.</p>
<p>Bạn trả theo GB, không theo số lần đổi IP. Không có giới hạn số lần đổi riêng, vì đổi nằm sẵn trong chế độ xoay.</p>`,
      },
    ],
    faqs: [
      { q: 'Cách đổi IP nhanh nhất bằng proxy là gì?', a: 'Dùng proxy xoay: bạn kết nối một lần, và mỗi yêu cầu ra bằng một IP mới.' },
      { q: 'Phiên sticky giữ IP bao lâu?', a: `Từ 1 phút đến ${S} phút, tùy bạn đặt cho từng danh sách.` },
      { q: 'Có cần phần mềm riêng để đổi IP không?', a: 'Không. Bạn chỉ cần nhập thông tin đăng nhập của dòng vào công cụ có ô proxy. Việc xoay diễn ra phía cổng.' },
      { q: 'Đổi IP bằng proxy có giống VPN không?', a: 'Không. Proxy chỉ áp dụng cho chương trình đã cài nó, không mã hóa lưu lượng và không đổi dấu vân tay của trình duyệt.' },
      { q: 'Tôi chọn được quốc gia của IP mới không?', a: 'Có. Quốc gia chọn được ở mọi pool. Thành phố chọn được ở dân cư tại những nơi pool có phủ.' },
      { q: 'Tính tiền thế nào?', a: 'Theo GB đã dùng, không theo số lần đổi IP. Không có thuê bao, số dư không hết hạn.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-telegram',
    group: 'telegram',
    nav: 'Proxy Telegram',
    pool: 'datacenter',
    keywords: ['proxy telegram', 'proxy socks5 cho telegram'],
    title: 'Proxy Telegram: thiết lập SOCKS5 theo GB | BurnerProxy',
    description: `Dùng proxy Telegram qua SOCKS5 với tên và mật khẩu ngay trong phần cài đặt proxy của Telegram. Trả theo GB từ ${D}, đăng ký chỉ cần email.`,
    h1: 'Proxy Telegram: nhập SOCKS5 vào cài đặt proxy của ứng dụng',
    lead: `Telegram có sẵn phần cài đặt proxy. Bạn chỉ cần thông tin đăng nhập SOCKS5 của một dòng: máy chủ, cổng, tên và mật khẩu. Dung lượng Telegram dùng qua proxy được tính theo GB, từ ${D}.`,
    sections: [
      {
        h2: 'Cách Telegram dùng proxy',
        html: `<p>Ứng dụng Telegram cho phép bạn nhập proxy riêng. Khi bật, lưu lượng của ứng dụng đi qua proxy đó, còn các chương trình khác trên máy thì không. Proxy telegram dạng SOCKS5 có hỗ trợ tên và mật khẩu, nên khớp với cách mọi dòng của chúng tôi đăng nhập.</p>
<p>Dòng nào của chúng tôi cũng có SOCKS5, nên bạn không cần mua gói riêng cho Telegram. Phần giải thích giao thức ở <a href="/vi/proxy-socks5">proxy SOCKS5</a>.</p>`,
      },
      {
        h2: 'Thiết lập proxy SOCKS5 cho Telegram',
        html: `<p>Với proxy socks5 cho telegram, làm theo các bước sau. Tên mục có thể khác đôi chút giữa các phiên bản và thiết bị.</p>
<ol>
<li>Mở bảng điều khiển BurnerProxy, mở một dòng và chép máy chủ, cổng SOCKS5, tên, mật khẩu.</li>
<li>Trong Telegram, vào Cài đặt, mục Dữ liệu và Bộ nhớ, rồi Cài đặt proxy. Trên máy tính, mục này nằm trong phần Nâng cao, phần Loại kết nối.</li>
<li>Chọn thêm proxy, kiểu SOCKS5.</li>
<li>Điền máy chủ, cổng, tên đăng nhập và mật khẩu, rồi lưu.</li>
</ol>
<p>Cổng SOCKS5 hiện cạnh mỗi dòng trong bảng điều khiển. Nếu có chỗ cho kiểu khác, hãy nhớ chọn đúng SOCKS5 chứ không phải kiểu khác.</p>`,
      },
      {
        h2: 'Chọn loại IP cho Telegram',
        html: `<p>Cả ba loại đều dùng được. Với việc nhắn tin thông thường, lượng dữ liệu nhỏ và <a href="/vi/proxy-datacenter">proxy datacenter</a> từ ${D} mỗi GB là đủ. Muốn IP của nhà mạng dân dụng thì chọn <a href="/vi/proxy-dan-cu">proxy dân cư</a>, từ ${R}. Muốn IP của điện thoại thì chọn mobile, từ ${M}.</p>
<p>Chế độ sticky hợp với Telegram hơn chế độ xoay, vì một ứng dụng đang mở kết nối lâu sẽ thấy IP đổi liên tục là bất tiện. Bạn giữ một IP đến ${S} phút.</p>`,
      },
      {
        h2: 'Dung lượng và quyền riêng tư',
        html: `<p>Tin nhắn chữ tốn rất ít. Ảnh, video và tệp lớn tốn nhiều, nên GB trên ví chủ yếu đi vào các tệp đó. Bạn có thể theo dõi số GB của từng dòng trong bảng điều khiển.</p>
<p>Proxy không mã hóa gì thêm và chỉ áp dụng cho ứng dụng đã cài nó. Chúng tôi lưu email, số GB trên mỗi dòng và các lần nạp, không lưu nội dung bạn gửi. Đăng ký chỉ cần email, nạp bằng crypto từ ${C} hoặc thẻ từ ${K}. Xem <a href="/vi/mua-proxy">mua proxy</a> để bắt đầu, hoặc <a href="/vi/cai-dat-proxy">cài đặt proxy</a> cho các ứng dụng khác.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy Telegram cần loại giao thức nào?', a: 'SOCKS5 có tên và mật khẩu. Mọi dòng của chúng tôi đều có sẵn giao thức này.' },
      { q: 'Tôi nhập thông tin vào đâu trong Telegram?', a: 'Trong cài đặt proxy của ứng dụng: mục Dữ liệu và Bộ nhớ trên điện thoại, hoặc mục Nâng cao trên máy tính. Tên mục có thể khác giữa các phiên bản.' },
      { q: 'Dùng Telegram qua proxy tốn bao nhiêu GB?', a: 'Tin nhắn chữ rất ít. Ảnh, video và tệp lớn tốn nhiều, và bạn xem số GB đã dùng của từng dòng trong bảng điều khiển.' },
      { q: 'Nên chọn xoay hay sticky cho Telegram?', a: `Sticky thường hợp hơn, vì ứng dụng giữ kết nối lâu. IP được giữ từ 1 đến ${S} phút.` },
      { q: 'Proxy có ảnh hưởng đến các ứng dụng khác không?', a: 'Không. Proxy trong Telegram chỉ áp dụng cho chính ứng dụng đó.' },
      { q: 'Giá bao nhiêu?', a: `Tính theo GB: từ ${D} datacenter, từ ${R} dân cư, từ ${M} mobile. Không có thuê bao.` },
    ],
  },
]
