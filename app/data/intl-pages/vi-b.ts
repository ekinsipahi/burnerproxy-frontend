/**
 * Vietnamese pages of BurnerProxy, part B (2026-12-06): how to check a proxy
 * yourself, what a proxy is, social media use, setup, and the country pages
 * (Vietnam residential, Vietnam mobile, USA, Japan, South Korea, Singapore).
 * Figures come from vi-util.ts; cities come from the targeting catalogue.
 */
import type { IntlPage } from '../intl-markets'
import { B, C, D, K, M, R, S, facts, over } from './vi-util'

/** price of n GB at a per-GB price written like "$0.99" */
const cost = (gb: number, per: string) => `$${(gb * Number(per.slice(1))).toFixed(2)}`

export const VI_B: IntlPage[] = [
  {
    market: 'vi',
    slug: 'kiem-tra-proxy',
    group: 'proxy-check',
    nav: 'Kiểm tra proxy',
    tool: 'my-ip',
    keywords: ['check proxy', 'proxy checker', 'kiểm tra proxy'],
    title: 'Check proxy: tự kiểm tra IP và quốc gia | BurnerProxy',
    description: 'Cách check proxy trong hai phút: đặt proxy vào trình duyệt, mở trang này và đọc IP đầu ra cùng quốc gia. Có sẵn lệnh curl -x để chạy bằng tay.',
    h1: 'Check proxy: tự kiểm tra proxy bằng trình duyệt hoặc curl',
    lead: `Trang này không có công cụ proxy checker riêng để dán danh sách vào. Thứ bạn cần để kiểm tra proxy chỉ là hai việc: đặt proxy vào trình duyệt hoặc vào lệnh curl, rồi đọc IP mà website nhìn thấy. Khung ở đầu trang hiển thị IP hiện tại và quốc gia của nó. Mở trang này qua proxy, bạn sẽ thấy địa chỉ của proxy thay cho địa chỉ máy mình.`,
    sections: [
      {
        h2: 'Check proxy bằng trình duyệt',
        html: `<p>Cách nhanh nhất để check proxy là dùng chính trang này. Làm theo thứ tự sau:</p>
<ol>
<li>Mở trang này khi chưa bật proxy và ghi lại IP trong khung ở đầu trang. Đó là địa chỉ thật của bạn.</li>
<li>Đặt proxy vào trình duyệt hoặc vào một tiện ích quản lý proxy. Trình duyệt cần cổng HTTP của line, cổng này nằm cạnh mỗi line trong bảng điều khiển.</li>
<li>Tải lại trang. Nếu IP và quốc gia trong khung đã đổi, proxy đang hoạt động.</li>
<li>Nếu IP vẫn là địa chỉ cũ, trình duyệt chưa dùng proxy: kiểm tra lại máy chủ, cổng, tên đăng nhập và mật khẩu.</li>
</ol>
<p>Khung ở đầu trang chỉ cho biết hai thứ: IP và quốc gia. Nó không chấm điểm proxy, không dò danh sách đen và không đo tốc độ. Những gì còn lại bạn tự đọc theo hướng dẫn bên dưới. Chưa biết cách nhập thông tin vào trình duyệt thì xem bài <a href="/vi/cai-dat-proxy">cài đặt proxy</a>.</p>`,
      },
      {
        h2: 'Kiểm tra proxy bằng một dòng curl -x',
        html: `<p>Ai làm việc với script thì kiểm tra proxy bằng terminal sẽ nhanh hơn. Lệnh <code>curl -x</code> gửi một request qua proxy tới dịch vụ trả về địa chỉ IP của người gọi:</p>
<pre>curl -x http://USERNAME:PASSWORD@HOST:PORT https://api.ipify.org</pre>
<p>Thay USERNAME, PASSWORD, HOST và PORT bằng thông tin của line trong bảng điều khiển. Kết quả là một địa chỉ IP. Chạy thêm một lần nữa không dùng proxy, hai địa chỉ phải khác nhau.</p>
<p>Muốn thử SOCKS5, đổi phần đầu thành <code>socks5h://</code>. Cách này hợp với script và công cụ dòng lệnh. Trình duyệt thì dùng cổng HTTP, vì Chrome và Firefox không đăng nhập được vào SOCKS5 bằng mật khẩu. Giải thích kỹ hơn nằm ở trang <a href="/vi/proxy-socks5">proxy SOCKS5</a>.</p>`,
      },
      {
        h2: 'Nên nhìn vào những gì khi kiểm tra proxy',
        html: `<p>Một lần chạy thành công chưa nói lên nhiều. Bốn điều dưới đây mới cho bạn bức tranh đủ:</p>
<ul>
<li><strong>IP đầu ra</strong>: có khác địa chỉ thật của bạn không.</li>
<li><strong>Quốc gia</strong>: khớp với nơi bạn đã chọn khi tạo list không. Khung ở đầu trang hiển thị quốc gia của IP.</li>
<li><strong>IP có đổi ở request kế tiếp không</strong>: với proxy xoay, mỗi request nhận một IP mới; với sticky session, IP giữ nguyên tới ${S} phút. Chạy lệnh curl ba lần liên tiếp là thấy ngay.</li>
<li><strong>Thời gian phản hồi</strong>: tự đo bằng curl với <code>-w "%{time_total}"</code> và lấy trung bình vài lần. Con số này phụ thuộc vào đường đi từ máy bạn tới website đích, nên đo ở nơi bạn thật sự dùng.</li>
</ul>
<p>Hai kiểu line cho kết quả khác nhau là điều bình thường. Line xoay đổi IP ở mỗi request, còn line sticky giữ IP. Ba kiểu được giải thích ở <a href="/vi/proxy-xoay">proxy xoay</a>.</p>`,
      },
      {
        h2: 'Khi kết quả không như mong đợi',
        html: `<p>Phần lớn lỗi đến từ cách nhập, không phải từ proxy. Đi qua danh sách ngắn này trước khi nghi ngờ line:</p>
<ul>
<li>Báo lỗi xác thực: sai tên đăng nhập hoặc mật khẩu, hoặc có ký tự đặc biệt chưa được mã hóa trong URL của lệnh curl.</li>
<li>Hết thời gian chờ: sai cổng, hoặc dùng cổng SOCKS5 trong trình duyệt.</li>
<li>Quốc gia không đúng: kiểm tra phần targeting của list. Quốc gia chọn được ở mọi pool, còn thành phố chỉ có ở pool dân cư nơi pool phủ tới.</li>
<li>Ví hết tiền: mỗi GB đều tính phí, line ngừng chạy khi số dư về không.</li>
</ul>
<p>Chưa có line nào? Nạp tối thiểu ${C} bằng crypto hoặc ${K} bằng thẻ, rồi mở list ở trang <a href="/vi/mua-proxy">mua proxy</a>. Lần nạp đầu tiên được cộng thêm ${B} tín dụng.</p>`,
      },
    ],
    faqs: [
      { q: 'Có công cụ proxy checker để dán cả danh sách vào không?', a: 'Không. Site này không có proxy checker online riêng. Bạn kiểm tra từng line bằng cách đặt proxy vào trình duyệt rồi mở trang này, hoặc chạy một dòng curl -x và đọc địa chỉ IP trả về.' },
      { q: 'Khung ở đầu trang cho tôi biết những gì?', a: 'Chỉ hai thông tin: địa chỉ IP mà website đang nhìn thấy và quốc gia của địa chỉ đó. Khung không đo tốc độ, không chấm điểm và không dò danh sách đen.' },
      { q: 'Làm sao biết proxy xoay đã đổi IP?', a: 'Chạy lệnh curl ba lần liên tiếp qua cùng một line xoay. Mỗi lần phải ra một IP khác. Với sticky session, ba lần đó ra cùng một IP cho tới khi hết thời gian giữ.' },
      { q: 'Vì sao trình duyệt không nhận proxy SOCKS5 có mật khẩu?', a: 'Chrome và Firefox không đăng nhập được vào SOCKS5 bằng tên đăng nhập và mật khẩu. Hãy dùng cổng HTTP của cùng line, cổng này hiển thị cạnh line trong bảng điều khiển.' },
      { q: 'Thời gian phản hồi của proxy là bao nhiêu?', a: 'Chúng tôi không đưa ra con số cố định vì nó phụ thuộc vào vị trí của bạn và website đích. Hãy tự đo bằng curl với tùy chọn time_total và lấy trung bình của vài lần chạy.' },
      { q: 'Kiểm tra proxy có tốn dung lượng không?', a: 'Có, nhưng rất nhỏ. Mỗi request tới dịch vụ trả về IP chỉ vài trăm byte, và mọi GB đều được tính vào số dư như lúc dùng bình thường.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-la-gi',
    group: 'guide-proxy',
    nav: 'Proxy là gì',
    keywords: ['proxy là gì', 'proxy vs vpn', 'proxy và vpn'],
    title: 'Proxy là gì? Cách hoạt động, loại proxy | BurnerProxy',
    description: 'Proxy là gì, hoạt động ra sao, có mấy loại (dân cư, 4G, datacenter) và khác VPN thế nào. Giải thích ngắn gọn, kèm cách trả tiền theo GB.',
    h1: 'Proxy là gì và dùng vào việc gì',
    lead: `Proxy là một máy chủ đứng giữa thiết bị của bạn và website. Bạn gửi request tới proxy, proxy gửi tiếp tới website bằng địa chỉ IP của nó, rồi trả kết quả về. Website thấy IP của proxy, không thấy IP của bạn. Bài này giải thích ngắn gọn proxy là gì, có những loại nào và khác VPN ở đâu.`,
    sections: [
      {
        h2: 'Proxy là gì: đường đi của một request',
        html: `<p>Khi mở một trang web bình thường, máy bạn nối thẳng tới website, và website ghi nhận IP nhà mạng cấp cho bạn. Khi có proxy, đường đi thành ba chặng: máy bạn, proxy, website.</p>
<p>Proxy nhận request, thay IP của bạn bằng IP của nó rồi chuyển đi. Website trả lời cho proxy, proxy chuyển lại cho bạn. Vì vậy IP và quốc gia mà website nhìn thấy là của proxy.</p>
<p>Để dùng, bạn cần bốn thông tin: địa chỉ máy chủ, cổng, tên đăng nhập và mật khẩu. Dán chúng vào trình duyệt, vào script hoặc vào ứng dụng. Muốn xem proxy có hoạt động không, làm theo bài <a href="/vi/kiem-tra-proxy">kiểm tra proxy</a>.</p>`,
      },
      {
        h2: 'Ba loại proxy theo nguồn IP',
        html: `<p>Điểm khác nhau lớn nhất giữa các proxy là IP đến từ đâu:</p>
<ul>
<li><strong>Dân cư</strong>: IP của đường truyền internet gia đình thật. Website thấy một người dùng thông thường từ quốc gia bạn chọn. Xem <a href="/vi/proxy-dan-cu">proxy dân cư</a>, giá từ ${R} mỗi GB.</li>
<li><strong>Di động 4G/5G</strong>: IP của nhà mạng di động, nhiều người dùng chung một địa chỉ. Xem <a href="/vi/proxy-4g">proxy 4G</a>, giá từ ${M} mỗi GB.</li>
<li><strong>Datacenter</strong>: IP của máy chủ trong trung tâm dữ liệu, nhanh và gọn. Xem <a href="/vi/proxy-datacenter">proxy datacenter</a>, giá từ ${D} mỗi GB.</li>
</ul>
<p>Cả ba pool nằm trên cùng một ví. Hơn 26 triệu IP ở hơn 180 quốc gia, và bạn đổi qua lại giữa các pool mà không phải lập tài khoản mới.</p>`,
      },
      {
        h2: 'Proxy xoay, sticky session và giao thức',
        html: `<p>Proxy xoay đổi IP ở mỗi request. Sticky session giữ nguyên một IP từ 1 phút tới ${S} phút, rồi mới đổi. Hai chế độ này chọn theo từng list và cùng giá. Bài <a href="/vi/proxy-xoay">proxy xoay</a> nói kỹ về lúc nào nên dùng cách nào.</p>
<p>Về giao thức, mọi line chạy qua HTTP, HTTPS và SOCKS5 bằng tên đăng nhập và mật khẩu. Không cần danh sách IP cho phép và không giới hạn số kết nối cùng lúc. Trình duyệt dùng cổng HTTP; script và công cụ dòng lệnh dùng thêm được SOCKS5, xem <a href="/vi/proxy-socks5">proxy SOCKS5</a>.</p>`,
      },
      {
        h2: 'Proxy vs VPN: khác nhau ở đâu',
        html: `<p>Hai thứ hay bị nhầm vì cùng đổi IP mà website nhìn thấy. Điểm khác nằm ở phạm vi. VPN thường bao toàn bộ lưu lượng của thiết bị. Proxy chỉ áp dụng cho chương trình mà bạn cài nó vào, ví dụ một trình duyệt hay một script.</p>
<p>Vì vậy câu hỏi proxy và VPN cái nào hợp hơn phụ thuộc vào việc bạn làm. Cần cho cả máy thì xem VPN. Cần cho một công cụ, chọn quốc gia hoặc thành phố theo từng tác vụ, đổi IP theo từng request, thì proxy hợp hơn.</p>
<p>Hai điều cần nhớ: proxy không mã hóa dữ liệu và không thay đổi dấu vân tay của trình duyệt. Nó chỉ thay địa chỉ IP mà website thấy.</p>`,
      },
      {
        h2: 'Trả tiền và bắt đầu',
        html: `<p>Dịch vụ tính theo GB đã dùng. Không gói đăng ký, không gia hạn, không có gói không giới hạn: mỗi GB đều được tính, và tín dụng không hết hạn. Đăng ký chỉ cần email và mật khẩu.</p>
<p>Nạp từ ${C} bằng crypto hoặc từ ${K} bằng thẻ. Giá mỗi GB giảm dần theo mức nạp lớn nhất của bạn; bảng đầy đủ xem trong bảng điều khiển sau khi đăng ký. Chi tiết nằm ở <a href="/vi/gia-proxy">giá proxy</a>, hoặc vào thẳng <a href="/vi/mua-proxy">mua proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy là gì nói ngắn gọn?', a: 'Proxy là máy chủ trung gian giữa bạn và website. Website thấy địa chỉ IP của proxy thay cho địa chỉ IP của bạn, còn kết quả vẫn được trả về cho bạn qua chính máy chủ đó.' },
      { q: 'Proxy có mã hóa dữ liệu không?', a: 'Không. Proxy chỉ thay địa chỉ IP mà website nhìn thấy. Nó không mã hóa nội dung và không đổi dấu vân tay của trình duyệt.' },
      { q: 'Proxy và VPN khác nhau thế nào?', a: 'VPN thường bao toàn bộ lưu lượng của thiết bị, còn proxy chỉ áp dụng cho chương trình bạn cài nó vào. Proxy cho phép chọn quốc gia, thành phố và kiểu xoay theo từng tác vụ.' },
      { q: 'Nên chọn proxy dân cư, 4G hay datacenter?', a: 'Chọn dân cư khi cần IP của đường truyền gia đình thật. Chọn 4G khi cần IP nhà mạng di động. Chọn datacenter khi cần tốc độ và giá thấp nhất mỗi GB, và chấp nhận IP của máy chủ.' },
      { q: 'Tôi cần cung cấp giấy tờ gì để đăng ký?', a: 'Không cần giấy tờ, ảnh chân dung hay số điện thoại. Chỉ cần email và mật khẩu. Hệ thống lưu email, số GB dùng theo từng line và các lần nạp, không lưu website bạn truy cập.' },
      { q: 'Proxy có gói không giới hạn không?', a: 'Không. Dịch vụ tính theo GB, mỗi GB đều được tính vào số dư. Tín dụng không hết hạn và không có gia hạn tự động.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-mang-xa-hoi',
    group: 'social',
    nav: 'Proxy mạng xã hội',
    keywords: ['proxy facebook', 'proxy mmo', 'proxy tiktok', 'proxy instagram'],
    title: 'Proxy Facebook, TikTok, Instagram: cách dùng | BurnerProxy',
    description: 'Proxy Facebook, proxy TikTok, proxy Instagram và proxy MMO: dùng để xem nội dung theo quốc gia, kiểm tra quảng cáo, chạy công cụ. Trả theo GB.',
    h1: 'Proxy Facebook, TikTok, Instagram: dùng để làm gì',
    lead: `Proxy cho mạng xã hội thường được dùng vào những việc rất thực tế: xem một trang hiển thị thế nào ở quốc gia khác, kiểm tra quảng cáo theo khu vực, chạy công cụ thu thập số liệu công khai. Bài này nói về những việc đó, về pool nào hợp với việc nào và cách tính tiền theo GB.`,
    sections: [
      {
        h2: 'Proxy Facebook: xem nội dung theo khu vực',
        html: `<p>Nội dung và quảng cáo trên Facebook thay đổi theo vị trí của người xem. Người làm marketing cần biết một quảng cáo hiện ra thế nào ở Mỹ hay Nhật khi họ đang ngồi ở Việt Nam. Một proxy Facebook theo quốc gia cho phép mở đúng trang đó với IP của nước cần xem.</p>
<p>Việc phổ biến khác là kiểm tra trang fanpage hoặc cửa hàng có hiển thị đúng ngôn ngữ và giá theo khu vực không. Với kiểu việc này, pool dân cư là lựa chọn mặc định, vì IP thuộc đường truyền gia đình thật. Chi tiết nằm ở trang <a href="/vi/proxy-dan-cu">proxy dân cư</a>.</p>`,
      },
      {
        h2: 'Proxy TikTok và proxy Instagram',
        html: `<p>TikTok và Instagram đều là ứng dụng di động trước tiên. Vì vậy với proxy TikTok và proxy Instagram, nhiều người chọn IP nhà mạng di động để phù hợp với thiết bị họ đang mô phỏng hoặc kiểm thử. Pool 4G/5G có giá từ ${M} mỗi GB, xem <a href="/vi/proxy-4g">proxy 4G</a>.</p>
<p>Nếu việc của bạn là thu thập dữ liệu công khai như lượt xem, hashtag hay bình luận hiển thị công khai, pool dân cư xoay IP ở mỗi request thường đủ. Hãy đọc điều khoản của nền tảng trước khi chạy bất kỳ công cụ nào và chỉ làm những việc nền tảng cho phép.</p>
<p>Chúng tôi không hứa kết quả nào về tài khoản. Proxy chỉ thay địa chỉ IP mà nền tảng nhìn thấy; cách bạn sử dụng tài khoản vẫn do bạn quyết định.</p>`,
      },
      {
        h2: 'Proxy MMO: công cụ và script',
        html: `<p>Cụm từ proxy MMO thường chỉ nhu cầu chạy nhiều công cụ hoặc nhiều phiên làm việc song song. Mỗi line ở đây hỗ trợ HTTP, HTTPS và SOCKS5 bằng tên đăng nhập và mật khẩu, không cần danh sách IP cho phép và không giới hạn số kết nối cùng lúc.</p>
<p>Thường người dùng tạo một list xoay cho công cụ thu thập dữ liệu và một list sticky cho công việc cần giữ IP một lúc. Sticky session giữ cùng một IP từ 1 phút tới ${S} phút. Hai kiểu này cùng giá, bạn chỉ chọn khi tạo list. Giải thích kỹ ở <a href="/vi/proxy-xoay">proxy xoay</a>.</p>`,
      },
      {
        h2: 'Chọn pool nào, tốn bao nhiêu',
        html: `<ul>
<li><strong>Dân cư</strong> từ ${R} mỗi GB: hợp với xem nội dung theo quốc gia, kiểm tra quảng cáo, thu thập dữ liệu công khai.</li>
<li><strong>Di động 4G/5G</strong> từ ${M} mỗi GB: hợp khi cần IP nhà mạng di động.</li>
<li><strong>Datacenter</strong> từ ${D} mỗi GB: hợp với công việc nặng về lưu lượng mà không cần IP gia đình. Xem <a href="/vi/proxy-datacenter">proxy datacenter</a>.</li>
</ul>
<p>Ví dụ: một đợt kiểm tra 3 GB trên pool dân cư tốn ${cost(3, R)}. Dung lượng thật phụ thuộc vào số trang và kích thước ảnh, video bạn tải. Nếu chỉ cần đọc văn bản, mỗi trang nhẹ hơn rất nhiều.</p>`,
      },
      {
        h2: 'Bắt đầu mà không để lại nhiều dấu vết',
        html: `<p>Đăng ký chỉ cần email và mật khẩu, không cần giấy tờ, ảnh chân dung hay số điện thoại. Hệ thống lưu email, số GB dùng theo từng line và các lần nạp; không lưu website bạn truy cập hay nội dung.</p>
<p>Nạp từ ${C} bằng crypto hoặc từ ${K} bằng thẻ, lần nạp đầu được cộng thêm ${B} tín dụng. Tín dụng không hết hạn. Muốn mở line, vào trang <a href="/vi/mua-proxy">mua proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy Facebook dùng để làm gì?', a: 'Phổ biến nhất là xem trang và quảng cáo hiển thị thế nào ở quốc gia khác, kiểm tra ngôn ngữ và giá theo khu vực, và chạy công cụ thu thập số liệu công khai.' },
      { q: 'Dùng proxy TikTok hay proxy Instagram thì chọn pool nào?', a: 'Nhiều người chọn pool 4G/5G vì ứng dụng chạy trên điện thoại. Với việc đọc dữ liệu công khai, pool dân cư xoay IP cũng thường đủ. Cả hai đều tính theo GB.' },
      { q: 'Proxy MMO có giới hạn số kết nối không?', a: 'Không giới hạn số kết nối cùng lúc và không cần danh sách IP cho phép. Mỗi line đăng nhập bằng tên đăng nhập và mật khẩu qua HTTP, HTTPS hoặc SOCKS5.' },
      { q: 'Dịch vụ có đảm bảo tài khoản không bị ảnh hưởng không?', a: 'Chúng tôi không đưa ra cam kết nào về tài khoản. Proxy chỉ thay địa chỉ IP mà nền tảng thấy, và bạn nên tuân thủ điều khoản của nền tảng.' },
      { q: 'Tôi trả tiền bằng cách nào?', a: `Bằng crypto từ ${C} mỗi lần nạp, hoặc bằng thẻ từ ${K}. Ví tính bằng đô la Mỹ và tín dụng không hết hạn.` },
      { q: 'Mất bao nhiêu để thử một việc nhỏ?', a: `Pool dân cư bắt đầu từ ${R} mỗi GB. Một việc kiểm tra dùng 1 GB tốn khoảng ${cost(1, R)}, và bạn chỉ trả cho phần đã dùng.` },
    ],
  },
  {
    market: 'vi',
    slug: 'cai-dat-proxy',
    group: 'setup',
    nav: 'Cài đặt proxy',
    keywords: ['socks5 chrome', 'cách dùng proxy', 'cách cài proxy', 'cài đặt proxy', 'socks5 username password', 'cấu hình proxy socks5'],
    title: 'SOCKS5 Chrome và cài đặt proxy trên máy | BurnerProxy',
    description: 'Cách cài proxy và cách dùng proxy trong Chrome, Windows, điện thoại và curl. Giải thích vì sao SOCKS5 Chrome cần cổng HTTP và cách đăng nhập.',
    h1: 'SOCKS5 Chrome và cài đặt proxy: cách dùng proxy trên máy',
    lead: `Bài này là cách dùng proxy từ đầu: lấy thông tin ở đâu, nhập vào đâu và kiểm tra thế nào. Bạn cần bốn thứ từ bảng điều khiển: máy chủ, cổng, tên đăng nhập và mật khẩu. Có đủ chúng, việc còn lại chỉ mất vài phút trên Windows, điện thoại hoặc trong một dòng lệnh.`,
    sections: [
      {
        h2: 'Cách cài proxy: bốn thông tin cần có',
        html: `<p>Mỗi line trong bảng điều khiển hiển thị đủ bốn thông tin:</p>
<ul>
<li><strong>Máy chủ</strong>: địa chỉ để kết nối.</li>
<li><strong>Cổng</strong>: có một cổng cho HTTP và một cổng cho SOCKS5, cả hai nằm cạnh line.</li>
<li><strong>Tên đăng nhập</strong>: riêng của bạn, có thể kèm tham số chọn quốc gia hay kiểu phiên.</li>
<li><strong>Mật khẩu</strong>: riêng của bạn.</li>
</ul>
<p>Không cần danh sách IP cho phép, vì line đăng nhập bằng tên đăng nhập và mật khẩu. Vì thế cùng một line dùng được từ nhiều máy khác nhau, với số kết nối cùng lúc không bị giới hạn. Chưa có line thì mở ở trang <a href="/vi/mua-proxy">mua proxy</a>.</p>`,
      },
      {
        h2: 'SOCKS5 Chrome: vì sao nên dùng cổng HTTP',
        html: `<p>Hai trình duyệt này thiếu hộp thoại hỏi mật khẩu cho SOCKS5. Nếu bạn nhập socks5 username password vào trình duyệt, nó sẽ không hỏi mật khẩu và kết nối thất bại. Cách xử lý đơn giản: trong trình duyệt, dùng cổng HTTP của cùng line.</p>
<p>Cổng SOCKS5 vẫn có chỗ dùng: script, công cụ dòng lệnh và những ứng dụng hỗ trợ đăng nhập SOCKS5. Giao thức và khác biệt với HTTP được giải thích ở <a href="/vi/proxy-socks5">proxy SOCKS5</a>.</p>
<p>Ai làm việc với tiện ích quản lý proxy có thể thấy mục cấu hình proxy SOCKS5 trong cài đặt của tiện ích. Khi đó hãy chọn loại HTTP cho trình duyệt, rồi nhập đúng máy chủ và cổng HTTP.</p>`,
      },
      {
        h2: 'Cài đặt proxy trên Windows và điện thoại',
        html: `<p>Trên Windows, vào Cài đặt, mục Mạng và Internet, rồi Proxy. Bật thiết lập proxy thủ công, nhập máy chủ và cổng HTTP, lưu lại. Windows sẽ hỏi tên đăng nhập và mật khẩu ở lần mở trang đầu tiên.</p>
<p>Cài đặt proxy này áp dụng cho nhiều ứng dụng của hệ thống cùng lúc. Nếu chỉ muốn một trình duyệt dùng proxy, dùng tiện ích proxy của chính trình duyệt đó để các ứng dụng khác không bị ảnh hưởng.</p>
<p>Trên điện thoại, mở thông tin mạng Wi-Fi đang dùng, tìm mục proxy và chọn thủ công. Nhập máy chủ và cổng HTTP. Một số hệ điều hành chỉ áp dụng proxy cho kết nối Wi-Fi, không áp dụng cho dữ liệu di động.</p>`,
      },
      {
        h2: 'Dùng proxy trong script và curl',
        html: `<p>Với công cụ dòng lệnh, thông tin nằm ngay trong địa chỉ proxy:</p>
<pre>curl -x http://USERNAME:PASSWORD@HOST:PORT https://api.ipify.org</pre>
<p>Dùng SOCKS5 thì đổi phần đầu thành <code>socks5h://</code> và dùng cổng SOCKS5. Phần lớn thư viện HTTP cho script đều có tùy chọn proxy nhận cùng kiểu địa chỉ này.</p>
<p>Muốn xem IP đã đổi hay chưa, đọc bài <a href="/vi/kiem-tra-proxy">kiểm tra proxy</a>. Muốn IP đổi ở mỗi request hay giữ tới ${S} phút, chọn kiểu list khi tạo, xem thêm <a href="/vi/proxy-xoay">proxy xoay</a>.</p>`,
      },
      {
        h2: 'Những lỗi thường gặp khi cấu hình',
        html: `<ul>
<li>Trình duyệt không hỏi mật khẩu: bạn đang dùng cổng SOCKS5, hãy chuyển sang cổng HTTP.</li>
<li>Báo sai xác thực: kiểm tra lại tên đăng nhập, mật khẩu và khoảng trắng thừa khi sao chép.</li>
<li>IP không đổi: proxy chưa được áp dụng cho chương trình bạn đang dùng.</li>
<li>Kết nối dừng đột ngột: số dư về không, mỗi GB đều tính phí. Nạp thêm từ ${C} bằng crypto hoặc ${K} bằng thẻ.</li>
</ul>
<p>Proxy chỉ bao chương trình bạn đã cài nó vào. Nó không mã hóa dữ liệu và không đổi dấu vân tay của trình duyệt. Ai cần bức tranh tổng quát hơn có thể đọc <a href="/vi/proxy-la-gi">proxy là gì</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Cách cài proxy nhanh nhất là gì?', a: 'Lấy máy chủ, cổng HTTP, tên đăng nhập và mật khẩu từ bảng điều khiển, nhập vào cài đặt proxy của trình duyệt hoặc của hệ điều hành, rồi mở trang kiểm tra IP để xem địa chỉ đã đổi chưa.' },
      { q: 'Vì sao SOCKS5 trong Chrome không đăng nhập được?', a: 'Chrome và Firefox không đăng nhập được vào SOCKS5 bằng mật khẩu. Hãy dùng cổng HTTP của cùng line trong trình duyệt, còn cổng SOCKS5 dùng cho script và công cụ hỗ trợ nó.' },
      { q: 'Tôi có cần thêm IP của mình vào danh sách cho phép không?', a: 'Không. Line đăng nhập bằng tên đăng nhập và mật khẩu, không có danh sách IP cho phép, nên dùng được từ nhiều máy.' },
      { q: 'Cổng của line là số nào?', a: 'Cổng hiển thị cạnh mỗi line trong bảng điều khiển, một cổng cho HTTP và một cổng cho SOCKS5. Hãy sao chép từ đó để tránh nhầm.' },
      { q: 'Cài đặt proxy trên Windows có áp dụng cho mọi ứng dụng không?', a: 'Nhiều ứng dụng của hệ thống sẽ dùng cài đặt này, nhưng không phải tất cả. Muốn giới hạn trong một trình duyệt, dùng tiện ích proxy của trình duyệt đó.' },
      { q: 'Sau khi cài xong, làm sao biết proxy đang chạy?', a: 'Mở trang kiểm tra IP qua proxy và so với địa chỉ thật của bạn. Nếu IP và quốc gia đã đổi theo line, proxy đang hoạt động.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-viet-nam',
    group: 'geo-vn',
    nav: 'Proxy Việt Nam',
    pool: 'residential',
    keywords: ['proxy vietnam', 'mua proxy việt nam', 'mua proxy việt', 'proxy việt nam', 'mua proxy viet', 'proxy xoay việt nam', 'proxy socks5 việt nam', 'proxy dân cư việt nam', 'thuê proxy việt nam', 'proxy hà nội', 'proxy hồ chí minh'],
    title: 'Proxy Vietnam: mua proxy Việt Nam, xoay IP | BurnerProxy',
    description: `Proxy Vietnam dân cư xoay IP: chọn thành phố từ Hà Nội tới Hồ Chí Minh, HTTP và SOCKS5, trả theo GB từ ${R}. Đăng ký chỉ cần email.`,
    h1: 'Proxy Vietnam: mua proxy Việt Nam dân cư, xoay IP theo thành phố',
    lead: `Trang này viết cho ai cần IP đặt ở Việt Nam: người làm việc từ nước ngoài nhưng muốn xem web như người trong nước, người chạy công cụ cần địa chỉ Việt Nam. Pool dân cư phủ 81 thành phố và thị xã trong danh mục chọn vị trí. Giá từ ${R} mỗi GB, trả theo lượng dùng.`,
    sections: [
      {
        h2: 'Vì sao cần IP Việt Nam',
        html: `<p>Nhiều website đổi nội dung theo vị trí. Giá và khuyến mãi trên Shopee, Tiki hay Lazada, tin đăng trên Chợ Tốt, kết quả của Google.com.vn: tất cả khác đi khi người xem ở nước ngoài. Một IP đặt tại Việt Nam cho bạn nhìn thấy đúng trang mà người trong nước thấy.</p>
<p>Người làm thương mại điện tử dùng nó để so sánh giá. Người làm SEO dùng nó để xem thứ hạng theo vị trí. Người viết công cụ thu thập dữ liệu dùng nó để chạy request từ trong nước. Mọi việc đều chỉ cần một địa chỉ: máy chủ, cổng, tên đăng nhập và mật khẩu.</p>`,
      },
      {
        h2: 'Mua proxy Việt Nam: dân cư và xoay IP',
        html: `<p>Người tìm mua proxy việt nam hoặc mua proxy việt thường muốn hai thứ: IP trông như của người dùng thật, và nhiều IP để luân phiên. Pool dân cư giải quyết cả hai. IP thuộc đường truyền gia đình, và list proxy xoay Việt Nam đổi IP ở mỗi request.</p>
<p>Cần giữ một IP lâu hơn thì tạo list sticky, giữ cùng địa chỉ từ 1 phút tới ${S} phút. Hai kiểu này cùng giá và chọn theo từng list. Kiểu xoay được giải thích ở <a href="/vi/proxy-xoay">proxy xoay</a>, còn bản mua trực tiếp nằm ở <a href="/vi/mua-proxy-xoay">mua proxy xoay</a>.</p>
<p>Những ai gõ mua proxy viet không dấu cũng vào cùng một trang này. Có thể bạn muốn thuê proxy Việt Nam theo tháng: ở đây không có thuê hạn định, bạn chỉ trả theo GB đã dùng và tín dụng không hết hạn.</p>`,
      },
      {
        h2: 'Proxy dân cư Việt Nam theo thành phố',
        html: `<p>Với proxy dân cư Việt Nam, bạn chọn thành phố khi tạo list. Danh mục hiện có 81 địa điểm, trong đó có Hà Nội, TP. Hồ Chí Minh, Đà Nẵng, Hải Phòng, Cần Thơ, Huế, Nha Trang, Đà Lạt, Vũng Tàu và Biên Hòa.</p>
<p>Ai cần proxy Hà Nội để xem tin đăng hay dịch vụ của miền Bắc chọn Hà Nội. Ai cần proxy Hồ Chí Minh cho thị trường phía Nam chọn TP. Hồ Chí Minh. Ở thị xã nhỏ, số IP sẵn có tại một thời điểm có thể ít, nên khi cần nhiều IP khác nhau hãy chọn thành phố lớn hoặc chỉ chọn quốc gia.</p>
<p>Nếu việc của bạn cần IP nhà mạng di động, mở trang <a href="/vi/proxy-4g-viet-nam">proxy 4G Việt Nam</a>. Còn xem tổng quan loại IP ở <a href="/vi/proxy-dan-cu">proxy dân cư</a>.</p>`,
      },
      {
        h2: 'Proxy SOCKS5 Việt Nam và giao thức',
        html: `<p>Mọi line chạy qua HTTP, HTTPS và SOCKS5 bằng tên đăng nhập và mật khẩu. Proxy SOCKS5 Việt Nam hợp với script và công cụ dòng lệnh. Chrome và Firefox không đăng nhập được vào SOCKS5 bằng mật khẩu, nên trong trình duyệt hãy dùng cổng HTTP của cùng line.</p>
<p>Chi tiết giao thức nằm ở <a href="/vi/proxy-socks5">proxy SOCKS5</a>, còn cách nhập thông tin vào trình duyệt xem ở <a href="/vi/cai-dat-proxy">cài đặt proxy</a>.</p>`,
      },
      {
        h2: 'Ví dụ tính chi phí và thông tin nhanh',
        html: `<p>Giả sử bạn kiểm tra giá 2.000 trang sản phẩm, mỗi trang tải khoảng 1 MB. Tổng cộng khoảng 2 GB, tốn ${cost(2, R)} ở mức giá thấp nhất của pool dân cư. Con số thật phụ thuộc vào kích thước trang bạn tải.</p>
${facts([
  ['Pool', 'dân cư, xoay hoặc sticky'],
  ['Giá', `từ ${R} mỗi GB`],
  ['Vị trí', 'quốc gia và 81 thành phố, thị xã'],
  ['Giao thức', 'HTTP, HTTPS, SOCKS5'],
  ['Nạp tối thiểu', `${C} bằng crypto, ${K} bằng thẻ`],
])}`,
      },
    ],
    faqs: [
      { q: 'Proxy Vietnam ở đây là loại IP nào?', a: `Là IP dân cư của đường truyền gia đình tại Việt Nam, xoay ở mỗi request hoặc giữ sticky tới ${S} phút. IP lấy từ pool dùng chung, còn tên đăng nhập và mật khẩu là của riêng bạn.` },
      { q: 'Có chọn được Hà Nội hoặc Hồ Chí Minh không?', a: 'Có. Danh mục vị trí có Hà Nội, TP. Hồ Chí Minh và nhiều thành phố khác. Ở thị xã nhỏ, số IP sẵn có tại một thời điểm có thể ít.' },
      { q: 'Tôi có thuê proxy Việt Nam theo tháng được không?', a: 'Không có thuê theo tháng hay theo tuần. Bạn trả theo GB đã dùng, không đăng ký, không gia hạn, và tín dụng không hết hạn.' },
      { q: 'Dùng proxy SOCKS5 Việt Nam trong Chrome có được không?', a: 'Chrome không đăng nhập được vào SOCKS5 bằng mật khẩu. Hãy dùng cổng HTTP của cùng line trong trình duyệt, và dùng SOCKS5 cho script.' },
      { q: 'Thanh toán bằng gì?', a: `Bằng crypto từ ${C} mỗi lần nạp hoặc bằng thẻ từ ${K}. Đăng ký chỉ cần email và mật khẩu, không cần giấy tờ.` },
      { q: 'Có pool di động cho Việt Nam không?', a: 'Có, riêng một pool 4G/5G. Nó được mô tả ở trang proxy 4G Việt Nam, vì cách chọn và giá khác pool dân cư.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-4g-viet-nam',
    group: 'geo-vn-mobile',
    nav: 'Proxy 4G Việt Nam',
    pool: 'mobile',
    keywords: ['proxy 4g việt nam', 'proxy mobile việt nam'],
    title: 'Proxy 4G Việt Nam: IP nhà mạng di động | BurnerProxy',
    description: `Proxy 4G Việt Nam cho ai cần IP của nhà mạng di động: xoay hoặc giữ phiên tới ${S} phút, giá từ ${M} mỗi GB, đăng ký chỉ cần email.`,
    h1: 'Proxy 4G Việt Nam: IP di động trong nước',
    lead: `Trang này chỉ nói về pool di động ở Việt Nam. Đây là địa chỉ của nhà mạng 4G/5G, khác với IP đường truyền gia đình. Giá từ ${M} mỗi GB, tính theo lượng dùng, không gói tháng. Cần IP gia đình thay vì IP di động thì sang trang proxy Việt Nam dân cư.`,
    sections: [
      {
        h2: 'Proxy 4G Việt Nam là gì',
        html: `<p>Mỗi địa chỉ trong pool này do một nhà mạng di động cấp cho thuê bao ở Việt Nam. Website thấy một lượt truy cập đến từ điện thoại trong nước. Đây là điểm khác lớn nhất với IP đặt trong trung tâm dữ liệu.</p>
<p>Điểm hay bị hiểu nhầm là proxy mobile Việt Nam không phải một điện thoại riêng của bạn. IP lấy từ pool dùng chung. Thứ riêng của bạn là tên đăng nhập và mật khẩu, còn sticky session giữ cùng một IP trong thời gian bạn chọn.</p>
<p>Tổng quan về kiểu IP này, cho mọi quốc gia, nằm ở <a href="/vi/proxy-4g">proxy 4G</a>.</p>`,
      },
      {
        h2: 'Khi nào chọn mobile thay vì dân cư',
        html: `<p>Chọn pool di động khi việc của bạn mô phỏng hoặc kiểm thử một ứng dụng chạy trên điện thoại, hoặc khi cần xem một trang như người đang dùng dữ liệu di động ở Việt Nam. Với kiểu việc khác, pool dân cư có giá thấp hơn.</p>
<p>So sánh nhanh: pool dân cư từ ${R} mỗi GB, pool datacenter từ ${D} mỗi GB, pool di động từ ${M} mỗi GB. Mức giá cao hơn phản ánh nguồn IP khó có hơn. Muốn xem pool dân cư của cùng quốc gia, mở <a href="/vi/proxy-viet-nam">proxy Việt Nam</a>.</p>`,
      },
      {
        h2: 'Xoay IP hoặc giữ phiên',
        html: `<p>Với pool di động, bạn chọn hai chế độ khi tạo list. Chế độ xoay cho IP mới ở mỗi request. Chế độ sticky giữ cùng một IP từ 1 phút tới ${S} phút. Cả hai cùng giá.</p>
<p>Ai làm việc nhiều request ngắn, độc lập với nhau, nên chọn xoay. Ai làm một chuỗi thao tác liên tục trên cùng một trang nên chọn sticky, để IP không đổi giữa chừng. Hướng dẫn chi tiết ở <a href="/vi/proxy-xoay">proxy xoay</a>.</p>
<p>Mọi line chạy qua HTTP, HTTPS và SOCKS5 với tên đăng nhập và mật khẩu, không giới hạn số kết nối cùng lúc.</p>`,
      },
      {
        h2: 'Bắt đầu với line di động',
        html: `<p>Để mở một line di động mới, ví cần có tín dụng tương đương khoảng 1 GB của pool này, tức khoảng ${M}. Nạp tối thiểu ${C} bằng crypto hoặc ${K} bằng thẻ, nên lần nạp đầu đã đủ. Lần nạp đầu tiên còn được cộng thêm ${B} tín dụng.</p>
<p>Ví dụ: một đợt kiểm thử dùng 1,5 GB trên pool di động tốn ${cost(1.5, M)} ở mức giá thấp nhất. Giá mỗi GB giảm khi lần nạp lớn nhất của bạn tăng, và mức đã đạt sẽ không tăng lại. Bảng đầy đủ nằm trong bảng điều khiển sau khi đăng ký.</p>
<p>Vào trang <a href="/vi/mua-proxy">mua proxy</a> để mở line.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy 4G Việt Nam có IP của nhà mạng trong nước không?', a: 'Có, pool di động có phủ Việt Nam. Địa chỉ do nhà mạng di động cấp, nên website thấy một lượt truy cập từ điện thoại trong nước.' },
      { q: 'Proxy mobile Việt Nam có phải điện thoại riêng của tôi không?', a: 'Không. IP lấy từ pool dùng chung. Tên đăng nhập và mật khẩu là của riêng bạn, và sticky session giữ cùng một IP trong thời gian bạn chọn.' },
      { q: 'Giá proxy di động tính thế nào?', a: `Theo GB, từ ${M} mỗi GB. Giá giảm khi lần nạp lớn nhất của bạn tăng lên, và mức đã đạt không tăng lại.` },
      { q: 'Cần bao nhiêu tiền trong ví để mở line di động?', a: `Cần tương đương khoảng 1 GB tín dụng di động. Nạp tối thiểu ${C} bằng crypto hoặc ${K} bằng thẻ là đủ.` },
      { q: 'Có chọn được thành phố trong pool di động không?', a: 'Quốc gia chọn được ở mọi pool. Thành phố có ở pool dân cư nơi pool phủ tới, nên với IP gia đình theo thành phố hãy xem trang proxy Việt Nam.' },
      { q: 'Dùng được SOCKS5 không?', a: 'Được. Mọi line chạy qua HTTP, HTTPS và SOCKS5. Trình duyệt như Chrome dùng cổng HTTP của line, vì không đăng nhập được vào SOCKS5 bằng mật khẩu.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-my',
    group: 'geo-us',
    nav: 'Proxy Mỹ',
    keywords: ['proxy usa', 'proxy us', 'proxy mỹ', 'mua proxy mỹ', 'thuê proxy mỹ', 'proxy new york', 'proxy los angeles', 'proxy mỹ dân cư', 'proxy 4g mỹ'],
    title: 'Proxy USA: proxy Mỹ dân cư, 4G, xoay IP | BurnerProxy',
    description: `Proxy USA với IP dân cư và 4G ở hàng trăm thành phố Mỹ, từ New York tới Los Angeles. Xoay hoặc sticky tới ${S} phút, trả theo GB từ ${R}.`,
    h1: 'Proxy USA: proxy Mỹ dân cư và 4G theo thành phố',
    lead: `Mỹ là quốc gia có pool lớn nhất ở đây: ${over('US')} IP dân cư và danh mục hơn 1.000 thành phố để chọn. Trang này nói về lý do người ta cần IP Mỹ, pool nào hợp việc nào và cách tính chi phí. Mọi thứ trả theo GB, không đăng ký tháng.`,
    sections: [
      {
        h2: 'Vì sao cần IP Mỹ',
        html: `<p>Phần lớn dịch vụ và cửa hàng lớn chạy đầu tiên cho thị trường Mỹ. Giá và hàng còn trên Amazon.com và eBay, tin rao trên Craigslist, kết quả của Google.com: tất cả thay đổi theo vị trí người xem. Từ Việt Nam, bạn thấy một phiên bản khác.</p>
<p>Với IP đặt ở Mỹ, bạn mở đúng trang mà khách hàng Mỹ thấy. Người bán hàng quốc tế dùng nó để kiểm tra giá đối thủ. Người làm quảng cáo dùng nó để xem quảng cáo hiện ra ở Mỹ. Nhà phát triển dùng nó để kiểm thử dịch vụ chỉ mở cho khách trong nước.</p>`,
      },
      {
        h2: 'Proxy Mỹ dân cư, xoay và sticky',
        html: `<p>Nếu bạn muốn proxy mỹ dân cư, pool này dùng IP của đường truyền gia đình thật. Giá từ ${R} mỗi GB. Chế độ xoay đổi IP ở mỗi request, chế độ sticky giữ một IP từ 1 phút tới ${S} phút, cùng giá, chọn theo từng list.</p>
<p>Với người cần mua proxy mỹ để chạy công cụ ở quy mô lớn, thường chọn list xoay. Với việc cần giữ một phiên đăng nhập trong thời gian ngắn, chọn sticky. Hai kiểu được so sánh ở <a href="/vi/proxy-xoay">proxy xoay</a>, còn nguồn IP dân cư xem ở <a href="/vi/proxy-dan-cu">proxy dân cư</a>.</p>
<p>Có người tìm thuê proxy Mỹ theo tuần hay tháng. Ở đây không có thuê hạn định: bạn trả theo GB đã dùng và tín dụng không hết hạn.</p>`,
      },
      {
        h2: 'Proxy 4G Mỹ',
        html: `<p>Pool di động có phủ Mỹ. Proxy 4G Mỹ dùng IP của nhà mạng di động, hợp khi cần xem trang như người dùng điện thoại hoặc kiểm thử một ứng dụng di động ở thị trường này. Giá từ ${M} mỗi GB.</p>
<p>Để mở line di động, ví cần tương đương khoảng 1 GB tín dụng của pool đó. Đọc thêm ở <a href="/vi/proxy-4g">proxy 4G</a>. Pool datacenter từ ${D} mỗi GB không hứa phủ riêng một quốc gia; độ phủ hiển thị trực tiếp khi tạo list.</p>`,
      },
      {
        h2: 'Chọn thành phố: New York, Los Angeles và hơn nữa',
        html: `<p>Danh mục có hơn 1.000 thành phố của Mỹ. Cần proxy New York để xem giá và dịch vụ ở bờ Đông, chọn New York. Cần proxy Los Angeles cho bờ Tây, chọn Los Angeles. Ngoài ra còn Chicago, Houston, Miami, Dallas, Seattle, San Francisco, Las Vegas và Atlanta.</p>
<p>Ở thành phố nhỏ, số IP sẵn có tại một thời điểm có thể ít. Khi cần nhiều IP khác nhau cùng lúc, hãy chọn thành phố lớn hoặc chỉ chọn quốc gia.</p>
<p>Giao thức không đổi theo quốc gia: HTTP, HTTPS và SOCKS5, đăng nhập bằng tên đăng nhập và mật khẩu. Giải thích ở <a href="/vi/proxy-socks5">proxy SOCKS5</a>.</p>`,
      },
      {
        h2: 'Ví dụ chi phí và thông tin nhanh',
        html: `<p>Giả sử bạn theo dõi giá 5.000 sản phẩm mỗi ngày, mỗi trang khoảng 0,5 MB. Mỗi ngày dùng khoảng 2,5 GB, tức khoảng ${cost(2.5, R)} ở mức giá thấp nhất của pool dân cư. Kích thước thật tùy từng trang.</p>
${facts([
  ['Pool IP dân cư', `${over('US')} IP`],
  ['Thành phố', 'hơn 1.000 địa điểm trong danh mục'],
  ['Di động 4G/5G', 'có'],
  ['Giá dân cư', `từ ${R} mỗi GB`],
  ['Nạp tối thiểu', `${C} bằng crypto, ${K} bằng thẻ`],
])}
<p>Muốn mở line, vào <a href="/vi/mua-proxy">mua proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy USA ở đây là loại IP nào?', a: 'Có IP dân cư của đường truyền gia đình và IP di động 4G/5G. Cả hai chọn được theo quốc gia, và pool dân cư còn chọn được theo thành phố.' },
      { q: 'Proxy Mỹ có chọn được New York hay Los Angeles không?', a: 'Có. Danh mục thành phố của Mỹ gồm New York, Los Angeles và hơn 1.000 địa điểm khác.' },
      { q: 'Tôi có thuê proxy Mỹ theo tháng được không?', a: 'Không có thuê theo thời hạn. Bạn trả theo GB đã dùng, không gia hạn tự động, và tín dụng không hết hạn.' },
      { q: 'Proxy 4G Mỹ có sẵn không?', a: `Có, pool di động phủ Mỹ. Giá từ ${M} mỗi GB và ví cần tương đương khoảng 1 GB tín dụng di động để mở line mới.` },
      { q: 'Có pool datacenter riêng cho Mỹ không?', a: 'Chúng tôi không hứa pool datacenter cho một quốc gia cụ thể. Độ phủ datacenter hiển thị trực tiếp khi bạn tạo list.' },
      { q: 'Phải đưa giấy tờ gì để mua proxy Mỹ?', a: 'Không cần. Đăng ký chỉ cần email và mật khẩu, thanh toán bằng crypto hoặc thẻ.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-nhat-ban',
    group: 'geo-jp',
    nav: 'Proxy Nhật Bản',
    keywords: ['proxy nhật', 'proxy japan', 'proxy nhật bản', 'mua proxy nhật', 'proxy tokyo', 'proxy osaka'],
    title: 'Proxy Nhật: proxy Japan, Tokyo, Osaka | BurnerProxy',
    description: `Proxy Nhật dân cư và 4G cho Tokyo, Osaka và 13 địa điểm khác ở Nhật Bản. Xoay IP hoặc giữ sticky tới ${S} phút, trả theo GB từ ${R}.`,
    h1: 'Proxy Nhật: proxy Japan dân cư và 4G',
    lead: `Nhật Bản có ${over('JP')} IP dân cư và 15 thành phố trong danh mục chọn vị trí. Trang này dành cho ai cần xem web Nhật từ bên ngoài, kiểm tra giá trên các cửa hàng Nhật, hoặc chạy công cụ với IP trong nước. Trả theo GB, bắt đầu từ ${R}.`,
    sections: [
      {
        h2: 'Vì sao người ta tìm proxy Nhật',
        html: `<p>Nhiều trang Nhật Bản phục vụ khác nhau tùy theo vị trí. Rakuten và Mercari hiển thị hàng và giá cho người xem trong nước. Yahoo Japan, Amazon.co.jp và Google.co.jp cũng đổi kết quả theo nơi truy cập. Từ nước ngoài, bạn có thể không thấy đúng những gì người dùng Nhật thấy.</p>
<p>Người mua hộ hàng Nhật dùng IP Nhật để xem giá và hàng còn. Người làm quảng cáo dùng nó để kiểm tra bản hiển thị tại Nhật. Người làm dữ liệu dùng nó để chạy công cụ ở mức vài GB mỗi ngày.</p>`,
      },
      {
        h2: 'Proxy Japan: dân cư, xoay và sticky',
        html: `<p>Bạn gõ proxy japan hay proxy nhật bản thì cùng cần một việc: IP đặt tại Nhật. Pool dân cư dùng IP của đường truyền gia đình, giá từ ${R} mỗi GB. Danh sách xoay đổi IP ở mỗi request. Danh sách sticky giữ cùng IP từ 1 phút tới ${S} phút.</p>
<p>Hai chế độ cùng giá và chọn theo từng list. Với việc tải hàng loạt trang, chọn xoay. Với việc cần giữ một IP trong lúc đăng nhập và thao tác, chọn sticky. Giải thích kỹ ở <a href="/vi/proxy-xoay">proxy xoay</a>, và nguồn IP gia đình ở <a href="/vi/proxy-dan-cu">proxy dân cư</a>.</p>`,
      },
      {
        h2: 'Mua proxy Nhật: Tokyo, Osaka và các thành phố khác',
        html: `<p>Danh mục có 15 địa điểm ở Nhật: Tokyo, Osaka, Kyoto, Nagoya, Yokohama, Sapporo, Hiroshima, Kawasaki, Kumamoto, Naha, Gifu, Matsudo, Kawaguchi, Inzai và Hatsudai.</p>
<p>Ai cần proxy Tokyo chọn Tokyo, nơi tập trung nhiều dịch vụ và cửa hàng nhất. Ai cần proxy Osaka cho khu vực Kansai chọn Osaka. Khi bạn mua proxy nhật cho công việc cần nhiều IP khác nhau, thành phố lớn thường có nhiều IP sẵn có hơn thành phố nhỏ.</p>
<p>Pool di động cũng phủ Nhật, giá từ ${M} mỗi GB, xem <a href="/vi/proxy-4g">proxy 4G</a>. Pool datacenter từ ${D} mỗi GB không hứa phủ riêng một quốc gia.</p>`,
      },
      {
        h2: 'Ví dụ tính chi phí và thông tin nhanh',
        html: `<p>Giả sử bạn kiểm tra 1.500 trang sản phẩm, mỗi trang khoảng 1 MB, tổng khoảng 1,5 GB. Ở mức giá thấp nhất của pool dân cư, tốn ${cost(1.5, R)}. Trang nặng ảnh sẽ dùng nhiều hơn.</p>
${facts([
  ['Pool IP dân cư', `${over('JP')} IP`],
  ['Thành phố', '15 địa điểm trong danh mục'],
  ['Di động 4G/5G', 'có'],
  ['Giá dân cư', `từ ${R} mỗi GB`],
  ['Giao thức', 'HTTP, HTTPS, SOCKS5'],
])}
<p>Nạp tối thiểu ${C} bằng crypto hoặc ${K} bằng thẻ, lần nạp đầu được cộng thêm ${B}. Mở line ở <a href="/vi/mua-proxy">mua proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy Nhật có những thành phố nào?', a: 'Danh mục gồm 15 địa điểm: Tokyo, Osaka, Kyoto, Nagoya, Yokohama, Sapporo, Hiroshima, Kawasaki, Kumamoto, Naha và vài nơi khác.' },
      { q: 'Có proxy Tokyo hay proxy Osaka riêng không?', a: 'Có. Bạn chọn Tokyo hoặc Osaka ở phần chọn vị trí của pool dân cư khi tạo list.' },
      { q: 'Nhật Bản có pool di động không?', a: `Có, pool 4G/5G phủ Nhật Bản, giá từ ${M} mỗi GB. Ví cần tương đương khoảng 1 GB tín dụng di động để mở line mới.` },
      { q: 'Giá proxy Japan tính thế nào?', a: `Theo GB đã dùng, từ ${R} mỗi GB ở pool dân cư. Giá giảm khi lần nạp lớn nhất của bạn tăng, và mức đã đạt sẽ không tăng lại.` },
      { q: 'Có pool datacenter cho Nhật không?', a: 'Chúng tôi không hứa pool datacenter cho một quốc gia cụ thể. Độ phủ hiển thị trực tiếp khi bạn tạo list.' },
      { q: 'Cần giấy tờ gì để đăng ký?', a: 'Không cần. Chỉ cần email và mật khẩu, thanh toán bằng crypto hoặc thẻ.' },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-han-quoc',
    group: 'geo-kr',
    nav: 'Proxy Hàn Quốc',
    keywords: ['proxy hàn quốc'],
    title: 'Proxy Hàn Quốc: IP dân cư, 4G, Seoul | BurnerProxy',
    description: `Proxy Hàn Quốc dân cư và 4G cho Seoul, Busan, Incheon và 17 thành phố khác. Xoay IP hoặc sticky tới ${S} phút, trả theo GB từ ${R}.`,
    h1: 'Proxy Hàn Quốc: IP dân cư và 4G theo thành phố',
    lead: `Hàn Quốc có ${over('KR')} IP dân cư và 20 thành phố trong danh mục chọn vị trí, cùng một pool di động riêng. Trang này viết cho người cần xem web Hàn từ bên ngoài hoặc chạy công cụ với IP trong nước. Mọi thứ tính theo GB, từ ${R}.`,
    sections: [
      {
        h2: 'Vì sao cần IP Hàn Quốc',
        html: `<p>Internet Hàn Quốc có hệ sinh thái riêng. Naver là công cụ tìm kiếm chính của nhiều người dùng trong nước, Daum là cổng tin tức quen thuộc, còn Coupang và Gmarket là hai cửa hàng trực tuyến lớn. Nội dung của chúng thay đổi tùy vị trí người truy cập.</p>
<p>Từ nước ngoài, bạn có thể thấy kết quả tìm kiếm hay giá khác với người dùng ở Seoul. Người bán hàng, người làm SEO và người làm dữ liệu dùng IP Hàn Quốc để xem đúng phiên bản trong nước. Các dịch vụ chỉ mở trong nước cũng thường hỏi vị trí qua IP.</p>`,
      },
      {
        h2: 'Dân cư, xoay và sticky',
        html: `<p>IP của pool dân cư thuộc đường truyền gia đình thật, giá bắt đầu ở ${R} mỗi GB. Khi tạo list, bạn chọn xoay hay sticky. Xoay đổi IP ở mỗi request. Sticky giữ một IP từ 1 phút tới ${S} phút. Hai kiểu cùng giá.</p>
<p>Để quét nhiều trang, hãy dùng xoay. Để làm một chuỗi thao tác trên cùng một trang, hãy dùng sticky. Chi tiết xem <a href="/vi/proxy-xoay">proxy xoay</a>, còn bản tóm tắt về IP gia đình ở <a href="/vi/proxy-dan-cu">proxy dân cư</a>.</p>
<p>Về giao thức, line Hàn Quốc nhận cả HTTP, HTTPS lẫn SOCKS5, đều đăng nhập bằng tài khoản của bạn.</p>`,
      },
      {
        h2: 'Thành phố ở Hàn Quốc và pool di động',
        html: `<p>Danh mục có 20 địa điểm: Seoul, Busan, Incheon, Daegu, Daejeon, Gwangju, Suwon, Seongnam, Goyang, Ansan, Bucheon và vài nơi khác. Seoul là lựa chọn quen thuộc nhất khi bạn muốn xem trang giống người dùng ở thủ đô.</p>
<p>Pool di động cũng phủ Hàn Quốc, giá từ ${M} mỗi GB. Nó hợp khi bạn cần IP nhà mạng di động, xem <a href="/vi/proxy-4g">proxy 4G</a>. Với datacenter từ ${D} mỗi GB, chúng tôi không hứa phủ riêng từng quốc gia; độ phủ hiển thị trực tiếp khi tạo list.</p>`,
      },
      {
        h2: 'Ví dụ chi phí và thông tin nhanh',
        html: `<p>Giả sử bạn theo dõi giá 800 sản phẩm mỗi ngày, mỗi trang khoảng 1 MB, tức khoảng 0,8 GB mỗi ngày. Ở mức giá thấp nhất của pool dân cư, chi phí một ngày là ${cost(0.8, R)}. Con số thật phụ thuộc vào kích thước trang.</p>
${facts([
  ['Pool IP dân cư', `${over('KR')} IP`],
  ['Thành phố', '20 địa điểm trong danh mục'],
  ['Di động 4G/5G', 'có'],
  ['Giá dân cư', `từ ${R} mỗi GB`],
  ['Nạp tối thiểu', `${C} bằng crypto, ${K} bằng thẻ`],
])}
<p>Để mở line, vào <a href="/vi/mua-proxy">mua proxy</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy Hàn Quốc có những thành phố nào?', a: 'Danh mục gồm 20 địa điểm, trong đó có Seoul, Busan, Incheon, Daegu, Daejeon, Gwangju và Suwon.' },
      { q: 'Hàn Quốc có pool 4G không?', a: `Có. Pool di động phủ Hàn Quốc, giá từ ${M} mỗi GB, và ví cần tương đương khoảng 1 GB tín dụng di động để mở line mới.` },
      { q: 'Xem Naver hay Coupang từ nước ngoài cần loại proxy nào?', a: 'Pool dân cư theo quốc gia hoặc thành phố là lựa chọn quen thuộc, vì IP là của đường truyền gia đình trong nước.' },
      { q: 'Có thể giữ cùng một IP Hàn Quốc bao lâu?', a: `Với sticky session, từ 1 phút tới ${S} phút. Sau đó IP có thể đổi.` },
      { q: 'Có pool datacenter riêng cho Hàn Quốc không?', a: 'Chúng tôi không hứa pool datacenter cho một quốc gia cụ thể. Độ phủ hiển thị trực tiếp khi bạn tạo list.' },
      { q: 'Thanh toán thế nào?', a: `Bằng crypto từ ${C} hoặc bằng thẻ từ ${K}. Tín dụng không hết hạn và không có gia hạn tự động.` },
    ],
  },
  {
    market: 'vi',
    slug: 'proxy-singapore',
    group: 'geo-sg',
    nav: 'Proxy Singapore',
    pool: 'residential',
    keywords: ['proxy singapore', 'mua proxy singapore'],
    title: 'Proxy Singapore: mua proxy Singapore dân cư | BurnerProxy',
    description: `Mua proxy Singapore dân cư: IP gia đình, xoay hoặc sticky tới ${S} phút, trả theo GB từ ${R}. Danh mục có 6 địa điểm, chưa có pool di động.`,
    h1: 'Proxy Singapore: mua proxy Singapore dân cư theo GB',
    lead: `Singapore là một thị trường nhỏ nhưng nhiều dịch vụ chạy riêng cho nó. Pool dân cư ở đây có ${over('SG')} IP và 6 địa điểm trong danh mục. Chưa có pool di động cho Singapore. Giá từ ${R} mỗi GB, trả theo lượng dùng.`,
    sections: [
      {
        h2: 'Vì sao cần IP Singapore',
        html: `<p>Nhiều cửa hàng và dịch vụ khu vực Đông Nam Á có phiên bản riêng cho Singapore. Shopee Singapore, Lazada, Carousell và Google.com.sg đều hiển thị giá, hàng và tin đăng theo người dùng trong nước. Từ Việt Nam, bạn sẽ thấy phiên bản khác hoặc phiên bản chung của khu vực.</p>
<p>Người bán xuyên biên giới dùng IP Singapore để xem giá thật mà khách ở đó thấy. Người làm quảng cáo dùng nó để kiểm tra quảng cáo hiển thị ở thị trường này. Người làm dữ liệu dùng nó để chạy công cụ với địa chỉ tại chỗ.</p>`,
      },
      {
        h2: 'Mua proxy Singapore: pool dân cư',
        html: `<p>Khi bạn mua proxy singapore ở đây, bạn nhận IP của đường truyền gia đình. Danh sách xoay đổi IP ở mỗi request, danh sách sticky giữ một IP từ 1 phút tới ${S} phút. Hai kiểu cùng giá, chọn theo từng list.</p>
<p>Singapore chỉ có pool dân cư trong danh mục này, không có pool di động. Cần IP nhà mạng di động ở nơi khác, xem <a href="/vi/proxy-4g">proxy 4G</a>. Chúng tôi cũng không hứa pool datacenter cho Singapore; độ phủ datacenter hiển thị trực tiếp khi tạo list, xem <a href="/vi/proxy-datacenter">proxy datacenter</a>.</p>`,
      },
      {
        h2: 'Các địa điểm trong danh mục',
        html: `<p>Danh mục có 6 địa điểm: Singapore, Woodlands, Punggol, Marine Parade, Jurong Town và Kampong Pasir Ris. Vì đảo quốc nhỏ, phần lớn người dùng chỉ chọn quốc gia là đủ.</p>
<p>Ở một vài địa điểm nhỏ, số IP sẵn có tại một thời điểm có thể ít. Khi cần nhiều IP khác nhau cùng lúc, hãy chọn Singapore hoặc chọn cả quốc gia. Kiểu xoay được giải thích ở <a href="/vi/proxy-xoay">proxy xoay</a>.</p>`,
      },
      {
        h2: 'Ví dụ chi phí và thông tin nhanh',
        html: `<p>Giả sử bạn kiểm tra 600 tin đăng, mỗi trang khoảng 1 MB, tổng khoảng 0,6 GB. Ở mức giá thấp nhất của pool dân cư, tốn ${cost(0.6, R)}. Dung lượng thật phụ thuộc vào kích thước trang.</p>
${facts([
  ['Pool IP dân cư', `${over('SG')} IP`],
  ['Địa điểm', '6 địa điểm trong danh mục'],
  ['Di động 4G/5G', 'chưa có cho Singapore'],
  ['Giá dân cư', `từ ${R} mỗi GB`],
  ['Giao thức', 'HTTP, HTTPS, SOCKS5'],
])}
<p>Nạp tối thiểu ${C} bằng crypto hoặc ${K} bằng thẻ. Vào <a href="/vi/mua-proxy">mua proxy</a> để mở line.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy Singapore có những loại IP nào?', a: 'Hiện có pool dân cư với IP của đường truyền gia đình. Singapore chưa có pool di động trong danh mục này.' },
      { q: 'Có chọn được thành phố ở Singapore không?', a: 'Danh mục có 6 địa điểm, gồm Singapore, Woodlands, Punggol, Marine Parade, Jurong Town và Kampong Pasir Ris. Phần lớn người dùng chỉ cần chọn quốc gia.' },
      { q: 'Giá mua proxy Singapore là bao nhiêu?', a: `Từ ${R} mỗi GB ở pool dân cư, tính theo lượng dùng. Giá giảm khi lần nạp lớn nhất của bạn tăng lên.` },
      { q: 'Có pool datacenter cho Singapore không?', a: 'Chúng tôi không hứa pool datacenter cho một quốc gia cụ thể. Độ phủ hiển thị trực tiếp khi bạn tạo list.' },
      { q: 'IP Singapore giữ được bao lâu?', a: `Với sticky session, từ 1 phút tới ${S} phút. Với list xoay, IP đổi ở mỗi request.` },
      { q: 'Thanh toán và đăng ký thế nào?', a: `Đăng ký chỉ cần email và mật khẩu. Nạp bằng crypto từ ${C} hoặc bằng thẻ từ ${K}.` },
    ],
  },
]
