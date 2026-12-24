# Phòng thí nghiệm chủ quyền AI

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

**Ai có thể thay đổi cách xử lý khi hệ thống AI bỏ sót ca chuyển tuyến khẩn cấp?** Hai mạng lưới bệnh viện có cơ hội học hỏi như nhau. Hãy thay đổi cách lưu bằng chứng, chia sẻ phương pháp, lắng nghe phản biện và điều chỉnh quyết định.

[Chạy mô phỏng](https://kimphuctran.github.io/ai-sovereignty-lab/?lang=vi) · [Đọc bài báo](https://arxiv.org/abs/2606.00729)

[![Học hỏi có phối hợp ở tháng 18](assets/ai-sovereignty-lab.jpg)](https://kimphuctran.github.io/ai-sovereignty-lab/?lang=vi)

Đường liền biểu diễn số quy trình có thể tái sử dụng, đường đứt biểu diễn đối chứng. Dùng thanh trượt chọn tháng. Trong 100 sự cố mô phỏng, hệ thống phát hiện 94,3 ca và chuyển đổi an toàn ở 64,9 ca. Mức chênh 44,8 điểm phần trăm kết hợp tác động của học hỏi, quản trị và mức sẵn sàng của phương án dự phòng.

## Ba thí nghiệm

1. **Chỉ tăng lưu giữ và chia sẻ**, tháng 18. Mỗi mạng lưới bắt đầu với bốn quy trình, nhận bốn cơ hội mỗi tháng và mất 5% năng lực hằng tháng. Tăng tỷ lệ lưu giữ và chia sẻ từ 50% mỗi loại lên lần lượt 80% và 85% làm số quy trình kỳ vọng tăng từ 13,6 lên 34,4. Giữ nguyên cơ chế quản trị, xác suất chuyển đổi an toàn trong 30 ngày tăng từ 20,1% lên 27,9%.
2. **Có quyền nhưng thiếu phương án**. Tăng mức sẵn sàng của phương án dự phòng và quan sát bước cuối.
3. **Có phương án nhưng thiếu thẩm quyền**. Khôi phục quyền quyết định rồi giảm bảo vệ người phản biện. Bước nào đang cản trở hành động?

Tệp CSV gồm các tháng từ 0 đến 24. Mỗi tháng xét một sự cố mới, với xác suất tích lũy từ 0 đến 1.

## Mô hình và giới hạn

Mô hình giảng dạy dựa trên phương trình (2) và mục 4.2 của [bài báo](https://arxiv.org/abs/2606.00729). Kịch bản và tham số đều là giả lập, chưa hiệu chuẩn cho lâm sàng hoặc chính sách. Đổi tỷ lệ phần trăm sang phân số khi tính.

    C(t+1) = (1 − loss) C(t) + opportunities × retention × sharing
    P(detection) = 1 − exp(−C(t)/12)
    P(safe switch) = P(detection) × voice × authority × fallback

C là số lượng kỳ vọng. Khâu phát hiện dùng mô hình Poisson có trung bình C/12. Mỗi hệ số sau đó có điều kiện là đã đến bước tương ứng. Thang 12, cửa sổ 30 ngày và yêu cầu vượt qua mọi bước đều là giả định. Các lộ trình khắc phục khác có thể thay đổi kết quả.

## Chạy ngoại tuyến và kiểm tra

Mở [index.html](https://github.com/kimphuctran/ai-sovereignty-lab/raw/refs/heads/master/index.html) trong trình duyệt. Mặc định là tiếng Anh. Đổi ngôn ngữ vẫn giữ kịch bản, tham số và tháng. Tiêu đề cột CSV giữ nguyên tiếng Anh.

`?lang=en` · `?lang=fr` · `?lang=nl` · `?lang=vi`

Sửa phương trình trong `model.js`, kịch bản trong `ui.js` và bố cục trong `template.html`. Kiểm thử gồm 128 tổ hợp ở biên.

    python3 build.py
    node test.js
    node test-ui.js

## Giả thuyết cần kiểm chứng

[Chủ quyền AI, phương trình (1), §6.1](https://arxiv.org/abs/2606.00729). Bằng chứng cần đến đúng người, quy trình phải được giữ qua thay đổi nhân sự và cơ chế khuyến khích phải hỗ trợ phản biện có căn cứ. Các cơ chế này bổ trợ nhau, dấu cộng không tạo thành thang điểm. Khi nguồn lực, quyền hạn và phương án dự phòng tương đương, mạng lưới kết hợp cả ba có khắc phục an toàn nhiều sự cố hơn trong 30 ngày không? Cần hồ sơ sự cố độc lập để kiểm chứng.

Kim Phuc Tran. [Who Can Change Course? An Integrative Review of AI Sovereignty and Collective Learning Capacity](https://arxiv.org/abs/2606.00729). *AI & Society*, in press.

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran)
