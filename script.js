// Dữ liệu đầy đủ (nguyên văn, không tóm tắt) của 6 bài tập để hiển thị trong Modal
const PROJECTS_DATA = {
  1: {
    take: "TAKE 01 — BÀI TẬP 1 / MỤC 1.4",
    title: "Máy tính và các thiết bị ngoại vi",
    url: "https://docs.google.com/document/d/1IRvmcw2ehv4-Q0_3l-7e7z7aVhBWjUjhSwutC1PLONA/edit?usp=sharing",
    goal: "Mục tiêu chính của Module 1 là trang bị cho sinh viên như em những kiến thức nền tảng và kỹ năng thực tế để làm chủ máy tính, phục vụ hiệu quả hơn cho việc học tập và làm việc nhóm. Thay vì học lý thuyết suông, bài học hướng tới việc giúp em hiểu cách máy tính vận hành, biết phân biệt linh kiện phần cứng và phần mềm để tự chọn mua laptop phù hợp hay tự xử lý các lỗi cơ bản. Bên cạnh đó, module cũng rèn luyện cho em thói quen sắp xếp tệp tin khoa học, hiểu rõ cách kết nối mạng Wi-Fi, Bluetooth ổn định và sử dụng thành thạo bộ công cụ văn phòng cho việc học hàng ngày.",
    outcome: "Sau khi hoàn thành bài học này, em đã nắm vững được cấu hình máy tính như phân biệt CPU, RAM, ổ cứng, hiểu vai trò của hệ điều hành cũng như cách thức hoạt động của các kết nối không dây trong thực tế. Về mặt thực hành, em có thể tự tin quản lý dữ liệu cá nhân một cách logic và tự tay tạo ra các sản phẩm học thuật cơ bản gồm văn bản Word định dạng chuẩn, bảng tính Excel có phép tính đơn giản và bài thuyết trình PowerPoint rõ ràng. Quan trọng hơn cả, bài học giúp em hình thành ý thức sử dụng công nghệ an toàn, chỉ cài đặt phần mềm từ nguồn chính thống và thường xuyên cập nhật hệ thống để tự bảo vệ mình trước các rủi ro an ninh mạng.",
    process: "Trong bài tập thực hành này, em bắt đầu bằng việc mở File Explorer (dùng tổ hợp phím Windows + E hoặc nhấp vào biểu tượng thư mục trên thanh tác vụ), truy cập vào This PC và chọn một ổ đĩa phụ như ổ D:, E: (hoặc thư mục Documents nếu máy chỉ có ổ C:). Tại đây, em tạo một thư mục chính đặt tên theo cú pháp ThucHanh_hotensinhvien rồi mở vào bên trong để tạo tệp văn bản GhiChu.txt, sau đó đổi tên tệp thành GhiChuQuanTrong.txt. Tiếp theo, em tạo thêm một thư mục con tên là TaiLieu, thực hiện sao chép (Copy & Paste hoặc Ctrl + C, Ctrl + V) tệp GhiChuQuanTrong.txt vào thư mục con này. Sau đó, em quay lại thư mục chính tạo tệp mới DiChuyen.txt và di chuyển (Cut & Paste hoặc Ctrl + X, Ctrl + V) tệp đó sang thư mục TaiLieu. Cuối cùng, trong thư mục TaiLieu, em thực hành xóa thông thường tệp GhiChuQuanTrong.txt (chuyển vào Thùng rác bằng Delete) và xóa vĩnh viễn tệp DiChuyen.txt bằng tổ hợp phím Shift + Delete để không đi qua Thùng rác."
  },
  2: {
    take: "TAKE 02 — BÀI TẬP 2 / MỤC 2.4",
    title: "Khai thác dữ liệu và thông tin học thuật",
    url: "https://docs.google.com/document/d/1Qh9UW-U-8WagKdOPRLSqxbWwEnZ45s2QhBPE_2afNB8/edit?tab=t.0",
    goal: "Mục tiêu chính của Chương 2 là trang bị cho sinh viên như em những kiến thức và kỹ năng thực tế để khai thác, quản lý và sử dụng dữ liệu, thông tin một cách hiệu quả, có trách nhiệm trong môi trường số. Bài học hướng tới việc giúp em phân biệt rõ ràng các khái niệm nền tảng như dữ liệu, thông tin và tri thức, nắm vững mối quan hệ chuyển đổi giữa chúng, đồng thời biết cách tổ chức, lưu trữ dữ liệu khoa học trên máy tính cũng như dịch vụ đám mây. Bên cạnh đó, chương này còn rèn luyện cho em kỹ năng vận dụng các chiến lược, công cụ tìm kiếm kể cả ứng dụng trí tuệ nhân tạo để khai thác thông tin từ Internet và cơ sở dữ liệu học thuật.",
    outcome: "Sau khi hoàn thành bài học này, em đã hiểu rõ hơn về vai trò của dữ liệu lớn trong xã hội hiện đại, nắm được các nguyên tắc sắp xếp thư mục và sao lưu dữ liệu an toàn. Quan trọng hơn cả, em đã hình thành được tư duy phản biện khi đánh giá thông tin để nhận diện nguồn tin cậy, phát hiện tin giả và thông tin sai lệch. Đồng thời, em cũng hiểu và biết cách áp dụng các quy định về đạo đức, pháp luật, tôn trọng quyền tác giả, tránh đạo văn và trích dẫn nguồn tài liệu tham khảo đúng quy cách khi làm bài tập học thuật.",
    process: "Trong bài tập thực hành tìm kiếm và đánh giá thông tin học thuật, em đã chọn đề tài tìm hiểu về sức ảnh hưởng của truyền thông và mạng xã hội đối với sự phát triển của điện ảnh Việt Nam hiện nay. Quá trình làm bài bắt đầu từ việc xác định lý do chọn đề tài dựa trên bối cảnh doanh thu phim Việt năm 2025, sau đó em đặt ra ba mục tiêu chính là xem xét vai trò quảng bá của truyền thông, tác động của bình luận trực tuyến đến khán giả và những hạn chế cần lưu ý khi đánh giá thành công của phim qua mạng xã hội. Tiếp theo, em xây dựng bộ từ khóa tiếng Việt và tiếng Anh như điện ảnh Việt Nam, quảng bá phim, mạng xã hội, truyền thông điện tử, đánh giá phim, doanh thu phòng vé và văn hóa hội tụ để tìm kiếm trên công cụ học thuật, website nhà xuất bản, cổng thông tin Bộ Văn hóa, Thể thao và Du lịch cùng báo VietnamPlus. Từ đó, em chọn lọc được 10 tài liệu gồm 5 bài báo khoa học, 1 sách chuyên khảo và 4 bài viết báo chí, thông tin chính thống. Cuối cùng, em lập bảng đánh giá ưu điểm, hạn chế và độ tin cậy của từng nguồn dựa trên các tiêu chí về tác giả, cơ quan xuất bản, phương pháp nghiên cứu, nguồn trích dẫn và tính cập nhật, từ đó rút ra nhận xét rằng cần đối chiếu giữa cơ sở lý thuyết quốc tế và số liệu thực tiễn trong nước thay vì chỉ nhìn vào mức độ thảo luận trên mạng."
  },
  3: {
    take: "TAKE 03 — BÀI TẬP 2 / MỤC 3.4",
    title: "Tổng quan về trí tuệ nhân tạo & Kỹ thuật viết Prompt",
    url: "https://docs.google.com/document/d/14NiibFySXPhkznLqBjMKt3szIBcZxyqUBPG1YPP1-Uw/edit?tab=t.0#heading=h.xl93j7d0nq4n",
    goal: "Mục tiêu chính của Chương 3 là trang bị cho sinh viên như em những kiến thức và kỹ năng nền tảng về trí tuệ nhân tạo để không chỉ biết cách sử dụng như một công cụ, mà còn có thể tư duy phản biện, khai thác tiềm năng nhằm nâng cao năng lực số và nhận thức rõ trách nhiệm trong học thuật cũng như xã hội. Bài học hướng tới việc giúp em trình bày được lịch sử phát triển, phân biệt các khái niệm cốt lõi gồm AI, học máy, học sâu và AI tạo sinh cùng mối quan hệ giữa chúng, đồng thời phân tích được vai trò, cơ hội và thách thức của AI trong việc hỗ trợ học tập. Bên cạnh đó, chương này còn giúp em nắm vững nguyên lý hoạt động cơ bản của các mô hình ngôn ngữ lớn, rèn luyện kỹ năng viết prompt hiệu quả và thực hành so sánh một số công cụ phổ biến như ChatGPT, Gemini hay Copilot để giải quyết các nhiệm vụ học tập.",
    outcome: "Sau khi hoàn thành bài học này, em đã hiểu rõ hơn cách công nghệ AI tác động đến kỹ năng số và sự nghiệp tương lai, biết cách giao tiếp và ra lệnh cho AI sao cho đạt được kết quả mong muốn. Quan trọng hơn cả, em đã nhận diện và phân tích được các vấn đề về đạo đức, liêm chính học thuật và trách nhiệm khi ứng dụng AI vào quá trình học tập. Đồng thời, thông qua việc xem các video bài giảng, đọc tài liệu đính kèm, tham gia thảo luận tình huống đạo đức trên diễn đàn và hoàn thành bài trắc nghiệm, em đã củng cố sâu sắc hơn kiến thức lý thuyết lẫn khả năng vận dụng thực tế.",
    process: "Trong bài tập thực hành phát triển kỹ năng viết prompt hiệu quả trong học tập, em đã lựa chọn ba tác vụ phổ biến gồm tóm tắt một bài đọc học thuật về tác động của mạng xã hội đến sức khỏe tâm thần thanh thiếu niên, giải thích khái niệm lạm phát và tạo bộ câu hỏi ôn tập môn Giáo dục công dân lớp 10 về quyền con người. Với mỗi tác vụ, em đều xây dựng ba phiên bản prompt theo cấp độ từ cơ bản, cải tiến đến nâng cao rồi đem thử nghiệm trên ChatGPT để đối chiếu, so sánh chất lượng kết quả dựa trên các tiêu chí về độ chính xác, cấu trúc đầu ra, tính dễ hiểu, khả năng xử lý hiểu nhầm cũng như độ phù hợp với người học. Qua quá trình phân tích, em rút ra rằng prompt nâng cao hiệu quả nhất vì giảm thiểu được sự mơ hồ nhờ kết hợp nhiều kỹ thuật như gán vai trò, yêu cầu suy luận từng bước, cung cấp ngữ cảnh và đặt giới hạn thông tin để tránh việc AI tự suy đoán. Cuối cùng, em tổng hợp thành các nguyên tắc cùng công thức viết prompt hoàn chỉnh gồm vai trò, đối tượng, nhiệm vụ, ngữ cảnh, các bước thực hiện, định dạng đầu ra và giới hạn, đồng thời nhấn mạnh việc người học luôn cần chủ động kiểm chứng lại kết quả trước khi sử dụng."
  },
  4: {
    take: "TAKE 04 — BÀI TẬP 3 / MỤC 4.4",
    title: "Giao tiếp và hợp tác trong môi trường số",
    url: "https://docs.google.com/document/d/1oNYsnXnrhPnzcsfUSApxEYvs3levIFnR2SGo1HlXqeY/edit?usp=sharing",
    goal: "Mục tiêu chính của Chương 4 là trang bị cho sinh viên như em những kiến thức và kỹ năng thực hành cần thiết để giao tiếp, hợp tác hiệu quả trong môi trường số. Bài học hướng tới việc giúp em trình bày được các khái niệm cốt lõi về giao tiếp và hợp tác số, vận dụng thành thạo các công cụ như email, họp trực tuyến, mạng xã hội một cách chuyên nghiệp và có mục đích. Bên cạnh đó, chương này còn rèn luyện cho em cách sử dụng hiệu quả các nền tảng hợp tác trực tuyến, công cụ quản lý dự án cơ bản để làm việc nhóm, ứng dụng trí tuệ nhân tạo nhằm nâng cao hiệu suất giao tiếp, cũng như nắm vững các nguyên tắc ứng xử văn minh trên mạng (Netiquette), quản lý danh tính số và bảo vệ quyền riêng tư.",
    outcome: "Sau khi hoàn thành bài học này, em đã hiểu rõ hơn khi nào nên dùng email hay họp trực tuyến, cách làm việc nhóm online hiệu quả cũng như cách AI có thể hỗ trợ sắp xếp lịch làm việc, soạn thảo nội dung và dịch thuật. Thông qua việc xem các video bài giảng, đọc tài liệu đính kèm, thực hành tổ chức cuộc họp trực tuyến cùng nhóm và trả lời câu hỏi trắc nghiệm, em đã củng cố vững chắc kỹ năng phối hợp, tôn trọng ý kiến tập thể và bảo vệ thông tin cá nhân trên không gian mạng.",
    process: "Trong bài tập sử dụng công cụ hợp tác trực tuyến cho dự án nhóm về chủ đề xây dựng kế hoạch học tập và quản lý thời gian hiệu quả cho sinh viên năm nhất, em đảm nhận vai trò nghiên cứu tài liệu, soạn thảo nội dung và quản lý tệp tin. Quá trình làm bài được triển khai qua việc kết hợp ba công cụ chính gồm Messenger để trao đổi nhanh, tạo bình chọn thống nhất lịch họp và ghim các thông tin quan trọng; Google Docs để cùng nhau soạn thảo phần nội dung được phân công, góp ý bằng tính năng bình luận, đề xuất chỉnh sửa và theo dõi lịch sử phiên bản; và Google Drive để phân chia thư mục khoa học, đặt tên tệp theo quy chuẩn chung cũng như phân quyền truy cập rõ ràng nhằm tránh thất lạc hay xóa nhầm tài liệu. Trong suốt quá trình thực hiện, nhóm em gặp một số khó khăn như lịch học của các thành viên không trùng khớp, nguy cơ xung đột nội dung khi nhiều người cùng chỉnh sửa và việc lưu trữ tệp ban đầu còn phân tán. Nhóm đã kịp thời khắc phục bằng cách dùng tính năng bình chọn và ghim tóm tắt cuộc họp trên Messenger, phân chia rõ phần việc và chỉ dùng chế độ gợi ý khi sửa bài trên Google Docs, đồng thời chuẩn hóa lại cách đặt tên tệp trên Google Drive, qua đó giúp em rèn luyện tốt kỹ năng quản lý thời gian, bám sát tiến độ và giao tiếp văn minh khi làm việc nhóm từ xa."
  },
  5: {
    take: "TAKE 05 — BÀI TẬP 2 / MỤC 5.4",
    title: "Sáng tạo nội dung số với AI tạo sinh",
    url: "https://docs.google.com/document/d/1_OqE82C2iXmtcAs5r0WfBQRDC6hhehKc_Lpdzc2sbz0/edit?usp=sharing",
    goal: "Mục tiêu chính của Chương 5 là trang bị cho sinh viên như em những kiến thức và kỹ năng thực hành cần thiết để sáng tạo nội dung số một cách hiệu quả và có trách nhiệm trong học tập cũng như cuộc sống. Bài học hướng tới việc giúp em trình bày được các loại hình nội dung số phổ biến và quy trình sáng tạo một cách có hệ thống, sử dụng thành thạo các công cụ hỗ trợ (văn bản, hình ảnh, âm thanh, video) cũng như ứng dụng công cụ AI tạo sinh thông qua các kỹ thuật viết câu lệnh cơ bản. Bên cạnh đó, chương này còn rèn luyện cho em khả năng phân tích các vấn đề về bản quyền, sở hữu trí tuệ và các quy tắc đạo đức khi sáng tạo, sử dụng nội dung số, đặc biệt là với những sản phẩm có sự hỗ trợ của AI.",
    outcome: "Sau khi hoàn thành bài học này, em đã hiểu rõ hơn về quy trình biến ý tưởng thành sản phẩm hoàn thiện, biết cách lựa chọn công cụ phù hợp cho từng nhiệm vụ cụ thể cũng như cách đánh giá, tinh chỉnh nội dung do AI tạo ra để đảm bảo chất lượng và tính trung thực. Thông qua việc xem ba video bài giảng, đọc tài liệu đính kèm và so sánh sự khác biệt giữa hai nguồn, thực hành thiết kế Infographic bằng Canva và trả lời các câu hỏi trắc nghiệm, em đã củng cố vững chắc kỹ năng sáng tạo nội dung đa dạng phục vụ cho học tập và phát triển cá nhân.",
    process: "Trong bài tập thực hành ứng dụng AI tạo sinh để sáng tạo nội dung số, em đã thực hiện dự án thiết kế Infographic với chủ đề sống xanh tại đô thị gồm 5 thói quen nhỏ cho sinh viên bận rộn. Quá trình làm bài được triển khai qua việc kết hợp ba công cụ đại diện cho ba mảng khác nhau: sử dụng Google Gemini để lên dàn ý tiêu đề và nội dung, sau đó tự chỉnh sửa lại cho thực tế hơn với đời sống phòng trọ; sử dụng Midjourney với câu lệnh tiếng Anh để tạo bộ 5 hình minh họa nhân vật đồng bộ theo phong cách phẳng, lọc bỏ các ảnh lỗi và giữ lại những ảnh sắc nét nhất; và sử dụng Canva AI để tách nền hình minh họa, mở rộng khung ảnh nền và tham khảo gợi ý bố cục. Dù vậy, em không dùng nguyên mẫu gợi ý từ AI mà tự tay thiết lập hệ màu, chọn cặp font chữ tiếng Việt đồng bộ, vẽ đường dẫn mắt và cân đối khoảng trắng. Qua quá trình so sánh điểm mạnh, điểm yếu của từng công cụ, em rút ra nhận xét rằng AI là chất xúc tác tuyệt vời giúp tiết kiệm thời gian kỹ thuật và mở rộng ý tưởng, nhưng vẫn thiếu sự thấu cảm và hiểu biết bối cảnh thực tế, do đó vai trò của em đã chuyển từ người thực thi thủ công sang người điều phối, kiểm chứng thông tin và đảm bảo tính minh bạch, tôn trọng bản quyền trong sáng tạo."
  },
  6: {
    take: "TAKE 06 — BÀI TẬP 4 / MỤC 6.4",
    title: "An toàn và liêm chính học thuật trong môi trường số",
    url: "https://docs.google.com/document/d/1U0npE-s4l1gXtb4jP-DQ_mkmvRjNIXAJ4Ou6eWh7pzs/edit?usp=sharing",
    goal: "Mục tiêu chính của Chương 6 là trang bị cho sinh viên như em những kiến thức và kỹ năng thực hành cần thiết để đảm bảo an toàn thông tin cá nhân và duy trì tính liêm chính học thuật trong môi trường số. Bài học hướng tới việc giúp em nhận diện, phân tích các nguy cơ an ninh mạng phổ biến để bảo vệ thông tin và thiết bị số, đồng thời trình bày, thực hành các nguyên tắc về sức khỏe, an sinh số và ý thức trách nhiệm của một công dân số đối với cộng đồng và môi trường. Bên cạnh đó, chương này còn giúp em định nghĩa, phân biệt các hình thức vi phạm liêm chính học thuật như đạo văn, áp dụng thành thạo kỹ năng trích dẫn, diễn giải để phòng tránh, cũng như phân tích các vấn đề đạo đức, trách nhiệm và quy định pháp luật cơ bản của Việt Nam khi sử dụng AI tạo sinh.",
    outcome: "Sau khi hoàn thành bài học này, em đã hiểu rõ hơn về dấu chân số, danh tính số, những tác động của công nghệ đến sức khỏe thể chất, tinh thần và cách ứng xử có trách nhiệm trên không gian mạng. Thông qua việc xem bốn video bài giảng, đọc tài liệu đính kèm và so sánh sự khác biệt giữa hai nguồn, tham gia thảo luận nhóm phân tích tình huống email lừa đảo cùng cách xử lý an toàn và trả lời đầy đủ 15 câu hỏi trắc nghiệm, em đã củng cố vững chắc kỹ năng tự bảo vệ dữ liệu cá nhân và phòng tránh gian lận học thuật trong bối cảnh AI phát triển mạnh mẽ.",
    process: "Trong bài tập thực hành về sử dụng trí tuệ nhân tạo có trách nhiệm trong học tập và nghiên cứu, em đã bắt đầu bằng việc tìm hiểu định hướng sử dụng AI và khung năng lực gồm sáu miền tại Trường Đại học Khoa học Xã hội và Nhân văn – ĐHQGHN, sau đó so sánh với chính sách của Đại học Kinh tế Quốc dân và Đại học Kinh tế Thành phố Hồ Chí Minh. Tiếp theo, em thực hiện một nhiệm vụ học tập gắn với ngành Điện ảnh và Nghệ thuật đại chúng là tổng hợp, phân tích tác động của AI tạo sinh đối với hoạt động sáng tạo điện ảnh thông qua việc xây dựng ba prompt trên ChatGPT theo từng bước từ định hướng chủ đề, phân tích sâu đến tổng hợp luận điểm. Thay vì dùng nguyên văn đầu ra từ AI, em tự đánh giá, chọn lọc, loại bỏ ý trùng lặp, bổ sung nhận xét cá nhân và viết lời khai báo minh bạch về quá trình sử dụng công cụ. Từ đó, em phân tích các vấn đề đạo đức xoay quanh ranh giới giữa hỗ trợ hợp lý và gian lận học thuật, quyền sở hữu trí tuệ, trích dẫn nguồn gốc cũng như nguy cơ phụ thuộc vào công nghệ. Cuối cùng, em xây dựng bộ bảy nguyên tắc cá nhân và thiết kế nội dung infographic tóm tắt thông điệp rằng AI chỉ là công cụ hỗ trợ, còn người học luôn là người chủ động suy nghĩ, kiểm chứng thông tin và chịu trách nhiệm cuối cùng với sản phẩm của mình."
  }
};

// Menu mobile
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Bộ lọc dự án
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      if (filter === "all" || card.dataset.category === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Modal chi tiết dự án
const modal = document.getElementById("projectModal");
const modalTake = document.getElementById("modalTake");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalDocLink = document.getElementById("modalDocLink");
const modalClose = document.getElementById("modalClose");
const modalCloseBtn = document.getElementById("modalCloseBtn");

function openModal(id) {
  const data = PROJECTS_DATA[id];
  if (!data) return;
  modalTake.textContent = data.take;
  modalTitle.textContent = data.title;
  modalDocLink.href = data.url;
  modalBody.innerHTML = `
    <h4>Mục tiêu bài học</h4>
    <p>${data.goal}</p>
    <h4>Kết quả sau khi hoàn thành</h4>
    <p>${data.outcome}</p>
    <h4>Quá trình thực hành chi tiết</h4>
    <p>${data.process}</p>
  `;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".open-modal").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.project));
});

modalClose.addEventListener("click", closeModal);
modalCloseBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});
// Chuyển đổi chế độ Sáng / Tối (có lưu vào localStorage)
const themeToggle = document.getElementById("themeToggle");
const themeToggleIcon = themeToggle?.querySelector(".theme-toggle-icon");

function applyTheme(theme) {
  const isLight = theme === "light";
  document.documentElement.dataset.theme = isLight ? "light" : "dark";
  if (themeToggle) {
    themeToggle.setAttribute("aria-label", `Chuyển sang giao diện ${isLight ? "tối" : "sáng"}`);
    themeToggle.setAttribute("aria-pressed", String(isLight));
  }
  if (themeToggleIcon) themeToggleIcon.textContent = isLight ? "☾" : "☀";
}

// Áp dụng theme đã lưu (mặc định là dark)
const savedTheme = localStorage.getItem("portfolio_theme") === "light" ? "light" : "dark";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("portfolio_theme", nextTheme);
    applyTheme(nextTheme);
  });
}

