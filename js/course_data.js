window.EDUCODE_COURSES = [
  {
    "id": "python",
    "title": "Lập trình Python cơ bản",
    "category": "Ngôn ngữ lập trình",
    "level": "Cơ bản",
    "hours": 12,
    "image": "course_python.svg",
    "description": "Python là ngôn ngữ dễ đọc, phù hợp để học tư duy lập trình và xây dựng các công cụ tự động hóa. Khóa học đi từ cú pháp nền tảng đến xử lý dữ liệu dạng danh sách và tệp.",
    "chapters": [
      {
        "title": "Bắt đầu với Python",
        "lessons": [
          {
            "id": "python-01",
            "title": "Python và cách chương trình hoạt động",
            "minutes": 13,
            "summary": "Python thực thi mã lệnh theo thứ tự từ trên xuống. Trình thông dịch đọc mã nguồn và thực hiện từng câu lệnh; lỗi cú pháp thường được phát hiện trước khi chương trình chạy tiếp.",
            "theory": "Python thực thi mã lệnh theo thứ tự từ trên xuống. Trình thông dịch đọc mã nguồn và thực hiện từng câu lệnh; lỗi cú pháp thường được phát hiện trước khi chương trình chạy tiếp. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "print(\"Xin chào, EduCode!\")",
            "practice": "Chạy chương trình đầu tiên và thay đổi nội dung được in ra.",
            "tags": [
              "Python",
              "Môi trường"
            ],
            "takeaway": "Điểm cần nhớ: python và cách chương trình hoạt động là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "python-02",
            "title": "Biến và phép gán",
            "minutes": 16,
            "summary": "Biến là tên tham chiếu đến một giá trị. Phép gán = tạo hoặc cập nhật liên kết giữa tên biến và giá trị; nó không phải phép so sánh bằng.",
            "theory": "Biến là tên tham chiếu đến một giá trị. Phép gán = tạo hoặc cập nhật liên kết giữa tên biến và giá trị; nó không phải phép so sánh bằng. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "ten = \"An\"\ntuoi = 18\nprint(ten, tuoi)",
            "practice": "Tạo ba biến lưu tên, tuổi và điểm trung bình.",
            "tags": [
              "Biến",
              "Phép gán"
            ],
            "takeaway": "Điểm cần nhớ: biến và phép gán là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "python-03",
            "title": "Kiểu dữ liệu cơ bản",
            "minutes": 11,
            "summary": "int biểu diễn số nguyên, float biểu diễn số thực, str lưu văn bản và bool biểu diễn đúng/sai. Có thể kiểm tra kiểu bằng type().",
            "theory": "int biểu diễn số nguyên, float biểu diễn số thực, str lưu văn bản và bool biểu diễn đúng/sai. Có thể kiểm tra kiểu bằng type(). Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "so_luong = 12\ngia = 19.5\nten = \"Python\"\nprint(type(gia))",
            "practice": "Chọn kiểu dữ liệu thích hợp cho nhiệt độ, số học sinh và tên lớp.",
            "tags": [
              "Kiểu dữ liệu",
              "type"
            ],
            "takeaway": "Điểm cần nhớ: kiểu dữ liệu cơ bản là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Điều khiển luồng",
        "lessons": [
          {
            "id": "python-04",
            "title": "Nhập và xuất dữ liệu",
            "minutes": 14,
            "summary": "input() nhận dữ liệu dưới dạng chuỗi. Khi cần tính toán, hãy chuyển kiểu bằng int() hoặc float(); print() hỗ trợ in nhiều giá trị.",
            "theory": "input() nhận dữ liệu dưới dạng chuỗi. Khi cần tính toán, hãy chuyển kiểu bằng int() hoặc float(); print() hỗ trợ in nhiều giá trị. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "a = int(input(\"a = \"))\nb = int(input(\"b = \"))\nprint(\"Tổng:\", a + b)",
            "practice": "Nhập chiều dài và chiều rộng, sau đó in diện tích hình chữ nhật.",
            "tags": [
              "input",
              "print"
            ],
            "takeaway": "Điểm cần nhớ: nhập và xuất dữ liệu là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "python-05",
            "title": "Rẽ nhánh if/elif/else",
            "minutes": 17,
            "summary": "Điều kiện được đánh giá thành True hoặc False. Python thực hiện khối lệnh đầu tiên có điều kiện đúng; dấu : và thụt lề xác định phạm vi khối.",
            "theory": "Điều kiện được đánh giá thành True hoặc False. Python thực hiện khối lệnh đầu tiên có điều kiện đúng; dấu : và thụt lề xác định phạm vi khối. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "diem = 8.2\nif diem >= 8:\n    print(\"Giỏi\")\nelif diem >= 6.5:\n    print(\"Khá\")\nelse:\n    print(\"Cần cố gắng\")",
            "practice": "Viết chương trình phân loại số chẵn/lẻ và phân loại điểm.",
            "tags": [
              "Điều kiện",
              "if"
            ],
            "takeaway": "Điểm cần nhớ: rẽ nhánh if/elif/else là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "python-06",
            "title": "Vòng lặp for và while",
            "minutes": 12,
            "summary": "for thường duyệt qua một dãy phần tử hoặc range(); while lặp khi điều kiện còn đúng. Cần cập nhật trạng thái trong while để tránh lặp vô hạn.",
            "theory": "for thường duyệt qua một dãy phần tử hoặc range(); while lặp khi điều kiện còn đúng. Cần cập nhật trạng thái trong while để tránh lặp vô hạn. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "tong = 0\nfor i in range(1, 6):\n    tong += i\nprint(tong)",
            "practice": "Tính tổng các số từ 1 đến N bằng for và while.",
            "tags": [
              "for",
              "while"
            ],
            "takeaway": "Điểm cần nhớ: vòng lặp for và while là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Hàm và cấu trúc dữ liệu",
        "lessons": [
          {
            "id": "python-07",
            "title": "Xây dựng hàm",
            "minutes": 15,
            "summary": "Hàm gom một nhiệm vụ thành khối có tên. Tham số nhận dữ liệu đầu vào; return trả kết quả về nơi gọi hàm.",
            "theory": "Hàm gom một nhiệm vụ thành khối có tên. Tham số nhận dữ liệu đầu vào; return trả kết quả về nơi gọi hàm. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "def dien_tich(a, b):\n    return a * b\n\nprint(dien_tich(4, 5))",
            "practice": "Viết hàm tính chu vi hình chữ nhật và hàm kiểm tra số dương.",
            "tags": [
              "Hàm",
              "return"
            ],
            "takeaway": "Điểm cần nhớ: xây dựng hàm là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "python-08",
            "title": "Chuỗi và thao tác văn bản",
            "minutes": 10,
            "summary": "Chuỗi là dãy ký tự không thể sửa trực tiếp từng vị trí. Có thể truy cập bằng chỉ số, cắt lát và dùng các phương thức như lower(), strip(), split().",
            "theory": "Chuỗi là dãy ký tự không thể sửa trực tiếp từng vị trí. Có thể truy cập bằng chỉ số, cắt lát và dùng các phương thức như lower(), strip(), split(). Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "ho_ten = \"  Nguyen An  \"\nprint(ho_ten.strip().upper())",
            "practice": "Chuẩn hóa họ tên: bỏ khoảng trắng thừa và viết hoa.",
            "tags": [
              "Chuỗi",
              "Xử lý văn bản"
            ],
            "takeaway": "Điểm cần nhớ: chuỗi và thao tác văn bản là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "python-09",
            "title": "Danh sách và duyệt phần tử",
            "minutes": 13,
            "summary": "list lưu nhiều phần tử theo thứ tự và có thể thay đổi. append() thêm phần tử; len() trả số lượng; vòng lặp giúp xử lý từng phần tử.",
            "theory": "list lưu nhiều phần tử theo thứ tự và có thể thay đổi. append() thêm phần tử; len() trả số lượng; vòng lặp giúp xử lý từng phần tử. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "diem = [8, 7.5, 9]\ndiem.append(8.5)\nprint(max(diem), sum(diem) / len(diem))",
            "practice": "Nhập N điểm, tính điểm lớn nhất và trung bình.",
            "tags": [
              "Danh sách",
              "list"
            ],
            "takeaway": "Điểm cần nhớ: danh sách và duyệt phần tử là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      }
    ],
    "outcomes": [
      "Nắm được kiến thức cốt lõi của bắt đầu với python",
      "Nắm được kiến thức cốt lõi của điều khiển luồng",
      "Nắm được kiến thức cốt lõi của hàm và cấu trúc dữ liệu"
    ],
    "price": 299000
  },
  {
    "id": "cpp",
    "title": "Lập trình C++ từ cơ bản",
    "category": "Ngôn ngữ lập trình",
    "level": "Cơ bản",
    "hours": 20,
    "image": "course_cpp.svg",
    "description": "Khóa học xây dựng nền tảng C++ theo phong cách rõ ràng: cấu trúc chương trình, kiểu dữ liệu, điều khiển, hàm, mảng và xử lý chuỗi.",
    "chapters": [
      {
        "title": "Cấu trúc chương trình C++",
        "lessons": [
          {
            "id": "cpp-01",
            "title": "Một chương trình C++ tối giản",
            "minutes": 13,
            "summary": "Mã C++ thường bắt đầu bằng các thư viện cần dùng và hàm main(). Chương trình bắt đầu thực thi từ main; giá trị 0 thường biểu thị kết thúc thành công.",
            "theory": "Mã C++ thường bắt đầu bằng các thư viện cần dùng và hàm main(). Chương trình bắt đầu thực thi từ main; giá trị 0 thường biểu thị kết thúc thành công. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << \"Xin chao\" << endl;\n    return 0;\n}",
            "practice": "Biên dịch và chạy chương trình in ra tên của bạn.",
            "tags": [
              "C++",
              "main"
            ],
            "takeaway": "Điểm cần nhớ: một chương trình c++ tối giản là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "cpp-02",
            "title": "Biến, hằng và kiểu dữ liệu",
            "minutes": 16,
            "summary": "C++ yêu cầu khai báo kiểu cho biến. int phù hợp số nguyên, double cho số thực, char cho một ký tự và string cho văn bản; const tạo hằng không đổi.",
            "theory": "C++ yêu cầu khai báo kiểu cho biến. int phù hợp số nguyên, double cho số thực, char cho một ký tự và string cho văn bản; const tạo hằng không đổi. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    int tuoi = 18;\n    double diem = 8.5;\n    const int NAM = 2026;\n    cout << tuoi << \" \" << diem << endl;\n}",
            "practice": "Khai báo biến lưu mã học sinh, điểm và năm học; chọn kiểu phù hợp.",
            "tags": [
              "Kiểu dữ liệu",
              "const"
            ],
            "takeaway": "Điểm cần nhớ: biến, hằng và kiểu dữ liệu là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "cpp-03",
            "title": "Nhập xuất với cin và cout",
            "minutes": 11,
            "summary": "cout xuất dữ liệu ra màn hình; cin đọc dữ liệu phân tách bởi khoảng trắng. getline() đọc cả dòng, cần lưu ý bộ đệm khi kết hợp với cin.",
            "theory": "cout xuất dữ liệu ra màn hình; cin đọc dữ liệu phân tách bởi khoảng trắng. getline() đọc cả dòng, cần lưu ý bộ đệm khi kết hợp với cin. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << a + b << endl;\n    return 0;\n}",
            "practice": "Nhập hai số nguyên và in tổng, hiệu, tích.",
            "tags": [
              "cin",
              "cout"
            ],
            "takeaway": "Điểm cần nhớ: nhập xuất với cin và cout là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Điều kiện và vòng lặp",
        "lessons": [
          {
            "id": "cpp-04",
            "title": "Toán tử và biểu thức",
            "minutes": 14,
            "summary": "Biểu thức kết hợp toán hạng với toán tử số học, quan hệ và logic. % lấy phần dư với số nguyên; &&, || và ! lần lượt là AND, OR và NOT.",
            "theory": "Biểu thức kết hợp toán hạng với toán tử số học, quan hệ và logic. % lấy phần dư với số nguyên; &&, || và ! lần lượt là AND, OR và NOT. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "int a = 7, b = 3;\ncout << a / b << endl;\ncout << a % b << endl;",
            "practice": "Tính thương nguyên và số dư của hai số được nhập.",
            "tags": [
              "Toán tử",
              "Biểu thức"
            ],
            "takeaway": "Điểm cần nhớ: toán tử và biểu thức là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "cpp-05",
            "title": "Câu lệnh if và switch",
            "minutes": 17,
            "summary": "if/else phù hợp với điều kiện tổng quát; switch chọn nhánh theo giá trị nguyên hoặc enum. break ngăn thực hiện rơi xuống nhánh kế tiếp.",
            "theory": "if/else phù hợp với điều kiện tổng quát; switch chọn nhánh theo giá trị nguyên hoặc enum. break ngăn thực hiện rơi xuống nhánh kế tiếp. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "if (n % 2 == 0) cout << \"CHAN\" << endl;\nelse cout << \"LE\" << endl;",
            "practice": "Viết chương trình xếp loại điểm bằng if/else.",
            "tags": [
              "if",
              "switch"
            ],
            "takeaway": "Điểm cần nhớ: câu lệnh if và switch là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "cpp-06",
            "title": "Vòng lặp for, while, do-while",
            "minutes": 12,
            "summary": "for phù hợp khi biết số lần lặp; while kiểm tra điều kiện trước mỗi lượt; do-while luôn thực hiện thân ít nhất một lần.",
            "theory": "for phù hợp khi biết số lần lặp; while kiểm tra điều kiện trước mỗi lượt; do-while luôn thực hiện thân ít nhất một lần. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "int tong = 0;\nfor (int i = 1; i <= n; i++) {\n    tong += i;\n}\ncout << tong << endl;",
            "practice": "Tính tổng 1..N và đếm số chữ số của một số nguyên.",
            "tags": [
              "for",
              "while"
            ],
            "takeaway": "Điểm cần nhớ: vòng lặp for, while, do-while là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Hàm và dữ liệu dạng mảng",
        "lessons": [
          {
            "id": "cpp-07",
            "title": "Hàm và truyền tham số",
            "minutes": 15,
            "summary": "Hàm có kiểu trả về, tên, danh sách tham số và thân hàm. Truyền tham chiếu (&) cho phép hàm thay đổi biến gốc; const reference tránh sao chép không cần thiết.",
            "theory": "Hàm có kiểu trả về, tên, danh sách tham số và thân hàm. Truyền tham chiếu (&) cho phép hàm thay đổi biến gốc; const reference tránh sao chép không cần thiết. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "int tong(int a, int b) {\n    return a + b;\n}\n// cout << tong(3, 5);",
            "practice": "Tách chương trình tính tổng thành một hàm có hai tham số.",
            "tags": [
              "Hàm",
              "Tham số"
            ],
            "takeaway": "Điểm cần nhớ: hàm và truyền tham số là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "cpp-08",
            "title": "Mảng một chiều",
            "minutes": 10,
            "summary": "Mảng lưu các phần tử cùng kiểu trong vùng nhớ liên tiếp. Chỉ số bắt đầu từ 0; truy cập ngoài phạm vi là lỗi cần tránh.",
            "theory": "Mảng lưu các phần tử cùng kiểu trong vùng nhớ liên tiếp. Chỉ số bắt đầu từ 0; truy cập ngoài phạm vi là lỗi cần tránh. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "int a[5] = {2, 9, 1, 7, 4};\nint lonNhat = a[0];\nfor (int i = 1; i < 5; i++)\n    if (a[i] > lonNhat) lonNhat = a[i];",
            "practice": "Nhập N phần tử, tìm max, min và tính tổng mảng.",
            "tags": [
              "Mảng",
              "Duyệt"
            ],
            "takeaway": "Điểm cần nhớ: mảng một chiều là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "cpp-09",
            "title": "Chuỗi và hoàn thiện chương trình",
            "minutes": 13,
            "summary": "string hỗ trợ nối, truy cập ký tự, size() và getline(). Khi hoàn thiện chương trình, nên tách nhập, xử lý và xuất để dễ kiểm thử.",
            "theory": "string hỗ trợ nối, truy cập ký tự, size() và getline(). Khi hoàn thiện chương trình, nên tách nhập, xử lý và xuất để dễ kiểm thử. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "string hoTen;\ngetline(cin, hoTen);\ncout << \"Xin chao \" << hoTen << endl;",
            "practice": "Đếm số nguyên âm trong chuỗi và chuẩn hóa dữ liệu nhập.",
            "tags": [
              "string",
              "Kiểm thử"
            ],
            "takeaway": "Điểm cần nhớ: chuỗi và hoàn thiện chương trình là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      }
    ],
    "outcomes": [
      "Nắm được kiến thức cốt lõi của cấu trúc chương trình c++",
      "Nắm được kiến thức cốt lõi của điều kiện và vòng lặp",
      "Nắm được kiến thức cốt lõi của hàm và dữ liệu dạng mảng"
    ],
    "price": 329000
  },
  {
    "id": "web",
    "title": "Thiết kế Website với HTML & CSS",
    "category": "Phát triển Web",
    "level": "Cơ bản",
    "hours": 14,
    "image": "course_web.svg",
    "description": "Khóa học hướng dẫn xây dựng trang web tĩnh từ cấu trúc ngữ nghĩa HTML đến bố cục, màu sắc, responsive và khả năng truy cập bằng CSS.",
    "chapters": [
      {
        "title": "Nền tảng HTML",
        "lessons": [
          {
            "id": "web-01",
            "title": "HTML và cấu trúc tài liệu",
            "minutes": 13,
            "summary": "HTML mô tả cấu trúc và ý nghĩa nội dung. Một tài liệu chuẩn có doctype, html, head và body; metadata đặt trong head, nội dung hiển thị đặt trong body.",
            "theory": "HTML mô tả cấu trúc và ý nghĩa nội dung. Một tài liệu chuẩn có doctype, html, head và body; metadata đặt trong head, nội dung hiển thị đặt trong body. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "<!doctype html>\n<html lang=\"vi\">\n<head><meta charset=\"UTF-8\"><title>Trang đầu</title></head>\n<body><h1>Xin chào</h1></body>\n</html>",
            "practice": "Tạo trang giới thiệu cá nhân có tiêu đề, đoạn mô tả và ngôn ngữ tiếng Việt.",
            "tags": [
              "HTML",
              "Cấu trúc"
            ],
            "takeaway": "Điểm cần nhớ: html và cấu trúc tài liệu là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "web-02",
            "title": "Thẻ văn bản, liên kết và hình ảnh",
            "minutes": 16,
            "summary": "Heading tạo phân cấp nội dung; p tạo đoạn văn; a tạo liên kết; img nhúng ảnh và cần alt mô tả. Không dùng heading chỉ để thay đổi kích thước chữ.",
            "theory": "Heading tạo phân cấp nội dung; p tạo đoạn văn; a tạo liên kết; img nhúng ảnh và cần alt mô tả. Không dùng heading chỉ để thay đổi kích thước chữ. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "<h1>Khóa học</h1>\n<p>Học HTML từ cơ bản.</p>\n<a href=\"courses.html\">Xem khóa học</a>\n<img src=\"logo.png\" alt=\"Logo EduCode\">",
            "practice": "Tạo thẻ giới thiệu khóa học có liên kết và ảnh thay thế phù hợp.",
            "tags": [
              "Thẻ HTML",
              "Liên kết",
              "Ảnh"
            ],
            "takeaway": "Điểm cần nhớ: thẻ văn bản, liên kết và hình ảnh là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "web-03",
            "title": "Danh sách, bảng và biểu mẫu",
            "minutes": 11,
            "summary": "ul/ol biểu diễn danh sách; table biểu diễn dữ liệu dạng bảng; label kết nối nhãn với input để biểu mẫu dễ sử dụng hơn.",
            "theory": "ul/ol biểu diễn danh sách; table biểu diễn dữ liệu dạng bảng; label kết nối nhãn với input để biểu mẫu dễ sử dụng hơn. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\">\n<button type=\"submit\">Gửi</button>",
            "practice": "Tạo biểu mẫu đăng ký nhận tin với tên và email (chỉ giao diện).",
            "tags": [
              "Form",
              "Bảng",
              "Danh sách"
            ],
            "takeaway": "Điểm cần nhớ: danh sách, bảng và biểu mẫu là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Tạo kiểu và bố cục",
        "lessons": [
          {
            "id": "web-04",
            "title": "CSS và cách áp dụng",
            "minutes": 14,
            "summary": "CSS gồm bộ chọn, thuộc tính và giá trị. Có thể viết inline, internal hoặc external; tách file CSS giúp tái sử dụng và bảo trì.",
            "theory": "CSS gồm bộ chọn, thuộc tính và giá trị. Có thể viết inline, internal hoặc external; tách file CSS giúp tái sử dụng và bảo trì. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "<link rel=\"stylesheet\" href=\"style.css\">\n/* style.css */\nbody { font-family: Arial, sans-serif; }\nh1 { color: #2457d6; }",
            "practice": "Tạo file CSS riêng và áp dụng kiểu chữ, màu cho trang HTML.",
            "tags": [
              "CSS",
              "Selector"
            ],
            "takeaway": "Điểm cần nhớ: css và cách áp dụng là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "web-05",
            "title": "Box model",
            "minutes": 17,
            "summary": "Mỗi phần tử dạng hộp gồm content, padding, border và margin. box-sizing: border-box giúp width bao gồm padding và border, dễ kiểm soát kích thước.",
            "theory": "Mỗi phần tử dạng hộp gồm content, padding, border và margin. box-sizing: border-box giúp width bao gồm padding và border, dễ kiểm soát kích thước. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "* { box-sizing: border-box; }\n.card { padding: 20px; border: 1px solid #ddd; margin: 12px; }",
            "practice": "Tạo card có khoảng đệm, viền và khoảng cách ngoài; quan sát kích thước.",
            "tags": [
              "Box model",
              "Spacing"
            ],
            "takeaway": "Điểm cần nhớ: box model là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "web-06",
            "title": "Flexbox và Grid",
            "minutes": 12,
            "summary": "Flexbox phù hợp bố cục một chiều; Grid phù hợp bố cục hai chiều. gap tạo khoảng cách giữa các item mà không cần margin riêng từng phần tử.",
            "theory": "Flexbox phù hợp bố cục một chiều; Grid phù hợp bố cục hai chiều. gap tạo khoảng cách giữa các item mà không cần margin riêng từng phần tử. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": ".row { display: flex; gap: 16px; }\n.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }",
            "practice": "Tạo hàng điều hướng bằng Flexbox và lưới 3 thẻ khóa học bằng Grid.",
            "tags": [
              "Flexbox",
              "Grid"
            ],
            "takeaway": "Điểm cần nhớ: flexbox và grid là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Hoàn thiện giao diện",
        "lessons": [
          {
            "id": "web-07",
            "title": "Màu sắc, chữ và trạng thái",
            "minutes": 15,
            "summary": "Thiết kế cần hệ màu nhất quán, độ tương phản đủ và phân cấp chữ rõ ràng. :hover, :focus-visible giúp thể hiện trạng thái tương tác bằng chuột và bàn phím.",
            "theory": "Thiết kế cần hệ màu nhất quán, độ tương phản đủ và phân cấp chữ rõ ràng. :hover, :focus-visible giúp thể hiện trạng thái tương tác bằng chuột và bàn phím. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": ".button { background: #2457d6; color: white; }\n.button:hover { filter: brightness(.92); }\n.button:focus-visible { outline: 3px solid orange; }",
            "practice": "Xây dựng bộ màu và trạng thái hover/focus cho nút bấm.",
            "tags": [
              "Typography",
              "Trạng thái"
            ],
            "takeaway": "Điểm cần nhớ: màu sắc, chữ và trạng thái là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "web-08",
            "title": "Responsive với media query",
            "minutes": 10,
            "summary": "Responsive điều chỉnh bố cục theo không gian màn hình. Ưu tiên thiết kế mobile-first, dùng đơn vị linh hoạt và breakpoint khi nội dung cần đổi bố cục.",
            "theory": "Responsive điều chỉnh bố cục theo không gian màn hình. Ưu tiên thiết kế mobile-first, dùng đơn vị linh hoạt và breakpoint khi nội dung cần đổi bố cục. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "@media (max-width: 700px) {\n  .grid { grid-template-columns: 1fr; }\n  .nav { flex-direction: column; }\n}",
            "practice": "Kiểm tra trang ở màn hình rộng và hẹp; chuyển lưới 3 cột thành 1 cột.",
            "tags": [
              "Responsive",
              "Media query"
            ],
            "takeaway": "Điểm cần nhớ: responsive với media query là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "web-09",
            "title": "Tổ chức dự án và kiểm tra",
            "minutes": 13,
            "summary": "Tách HTML, CSS, ảnh theo thư mục; dùng đường dẫn tương đối nhất quán. Kiểm tra liên kết, alt ảnh, cấu trúc heading và hiển thị ở nhiều kích thước.",
            "theory": "Tách HTML, CSS, ảnh theo thư mục; dùng đường dẫn tương đối nhất quán. Kiểm tra liên kết, alt ảnh, cấu trúc heading và hiển thị ở nhiều kích thước. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "project/\n  html/index.html\n  css/style.css\n  assets/images/banner.jpg",
            "practice": "Rà soát một trang web: liên kết hỏng, ảnh thiếu alt, tràn ngang và tiêu đề sai cấp.",
            "tags": [
              "Tổ chức file",
              "Accessibility"
            ],
            "takeaway": "Điểm cần nhớ: tổ chức dự án và kiểm tra là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      }
    ],
    "outcomes": [
      "Nắm được kiến thức cốt lõi của nền tảng html",
      "Nắm được kiến thức cốt lõi của tạo kiểu và bố cục",
      "Nắm được kiến thức cốt lõi của hoàn thiện giao diện"
    ],
    "price": 279000
  },
  {
    "id": "javascript",
    "title": "JavaScript nền tảng và tương tác Web",
    "category": "Phát triển Web",
    "level": "Cơ bản",
    "hours": 18,
    "image": "course_javascript.svg",
    "description": "Học JavaScript để bổ sung hành vi cho website: dữ liệu, hàm, DOM, sự kiện và cập nhật giao diện an toàn.",
    "chapters": [
      {
        "title": "Ngôn ngữ JavaScript",
        "lessons": [
          {
            "id": "javascript-01",
            "title": "Vai trò của JavaScript trên website",
            "minutes": 13,
            "summary": "HTML tạo cấu trúc, CSS tạo kiểu và JavaScript xử lý hành vi. Trình duyệt chạy JavaScript và cung cấp các API như DOM để tương tác với tài liệu.",
            "theory": "HTML tạo cấu trúc, CSS tạo kiểu và JavaScript xử lý hành vi. Trình duyệt chạy JavaScript và cung cấp các API như DOM để tương tác với tài liệu. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "console.log(\"Hello JavaScript\");\nalert(\"Chào bạn!\");",
            "practice": "Phân biệt nhiệm vụ của HTML, CSS và JavaScript trong một trang có nút bấm.",
            "tags": [
              "JavaScript",
              "Browser"
            ],
            "takeaway": "Điểm cần nhớ: vai trò của javascript trên website là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "javascript-02",
            "title": "Khai báo biến và kiểu dữ liệu",
            "minutes": 16,
            "summary": "let dùng cho biến có thể gán lại; const dùng cho liên kết không gán lại. JavaScript có number, string, boolean, undefined, null và object.",
            "theory": "let dùng cho biến có thể gán lại; const dùng cho liên kết không gán lại. JavaScript có number, string, boolean, undefined, null và object. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "const ten = \"An\";\nlet diem = 8.5;\nconst dat = diem >= 5;\nconsole.log(ten, dat);",
            "practice": "Khai báo thông tin một khóa học và xác định học phí có miễn giảm không.",
            "tags": [
              "let",
              "const",
              "Kiểu dữ liệu"
            ],
            "takeaway": "Điểm cần nhớ: khai báo biến và kiểu dữ liệu là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "javascript-03",
            "title": "Toán tử và chuyển đổi kiểu",
            "minutes": 11,
            "summary": "Toán tử số học, so sánh và logic tạo biểu thức. Ưu tiên dùng === để so sánh cả giá trị lẫn kiểu; Number() chuyển chuỗi số thành number.",
            "theory": "Toán tử số học, so sánh và logic tạo biểu thức. Ưu tiên dùng === để so sánh cả giá trị lẫn kiểu; Number() chuyển chuỗi số thành number. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "const tuoi = Number(\"18\");\nconsole.log(tuoi === 18);\nconsole.log(tuoi >= 18 && tuoi < 60);",
            "practice": "Nhận chuỗi điểm số, chuyển thành số và kiểm tra đạt điều kiện.",
            "tags": [
              "Toán tử",
              "Type coercion"
            ],
            "takeaway": "Điểm cần nhớ: toán tử và chuyển đổi kiểu là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Điều khiển và hàm",
        "lessons": [
          {
            "id": "javascript-04",
            "title": "Điều kiện và vòng lặp",
            "minutes": 14,
            "summary": "if/else chọn nhánh; for lặp theo số lần; while lặp khi điều kiện đúng. Dùng break để thoát và continue để bỏ qua lượt hiện tại.",
            "theory": "if/else chọn nhánh; for lặp theo số lần; while lặp khi điều kiện đúng. Dùng break để thoát và continue để bỏ qua lượt hiện tại. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
            "practice": "In các số chẵn từ 2 đến 20 và giải thích điều kiện dừng.",
            "tags": [
              "if",
              "for",
              "while"
            ],
            "takeaway": "Điểm cần nhớ: điều kiện và vòng lặp là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "javascript-05",
            "title": "Hàm và phạm vi biến",
            "minutes": 17,
            "summary": "Hàm đóng gói thao tác có thể tái sử dụng. Tham số nhận đầu vào, return trả kết quả; biến khai báo bằng let/const có phạm vi khối.",
            "theory": "Hàm đóng gói thao tác có thể tái sử dụng. Tham số nhận đầu vào, return trả kết quả; biến khai báo bằng let/const có phạm vi khối. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "function tinhTong(a, b) {\n  return a + b;\n}\nconsole.log(tinhTong(3, 5));",
            "practice": "Viết hàm tính tiền sau giảm giá và hàm kiểm tra số chẵn.",
            "tags": [
              "Function",
              "Scope"
            ],
            "takeaway": "Điểm cần nhớ: hàm và phạm vi biến là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "javascript-06",
            "title": "Mảng và đối tượng",
            "minutes": 12,
            "summary": "Array lưu danh sách có thứ tự; object mô tả thực thể bằng cặp key-value. map biến đổi từng phần tử, filter lọc phần tử thỏa điều kiện.",
            "theory": "Array lưu danh sách có thứ tự; object mô tả thực thể bằng cặp key-value. map biến đổi từng phần tử, filter lọc phần tử thỏa điều kiện. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "const khoaHoc = [{ten:\"HTML\", gio:8}, {ten:\"JS\", gio:12}];\nconst ngan = khoaHoc.filter(k => k.gio < 10);",
            "practice": "Lọc danh sách khóa học có thời lượng dưới 10 giờ.",
            "tags": [
              "Array",
              "Object"
            ],
            "takeaway": "Điểm cần nhớ: mảng và đối tượng là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "DOM và tương tác",
        "lessons": [
          {
            "id": "javascript-07",
            "title": "Truy cập và thay đổi DOM",
            "minutes": 15,
            "summary": "DOM biểu diễn HTML thành cây đối tượng. querySelector chọn phần tử đầu tiên khớp bộ chọn; textContent cập nhật văn bản an toàn, classList quản lý class.",
            "theory": "DOM biểu diễn HTML thành cây đối tượng. querySelector chọn phần tử đầu tiên khớp bộ chọn; textContent cập nhật văn bản an toàn, classList quản lý class. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "const title = document.querySelector(\"h1\");\ntitle.textContent = \"Chào mừng đến EduCode\";",
            "practice": "Chọn một tiêu đề và thay đổi nội dung sau khi trang tải.",
            "tags": [
              "DOM",
              "querySelector"
            ],
            "takeaway": "Điểm cần nhớ: truy cập và thay đổi dom là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "javascript-08",
            "title": "Sự kiện người dùng",
            "minutes": 10,
            "summary": "addEventListener đăng ký hàm xử lý sự kiện. Với click, submit hoặc input, nên tách hành động xử lý thành hàm có nhiệm vụ rõ ràng.",
            "theory": "addEventListener đăng ký hàm xử lý sự kiện. Với click, submit hoặc input, nên tách hành động xử lý thành hàm có nhiệm vụ rõ ràng. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "const button = document.querySelector(\"button\");\nbutton.addEventListener(\"click\", () => {\n  console.log(\"Đã nhấn nút\");\n});",
            "practice": "Tạo nút tăng bộ đếm và cập nhật số trên giao diện.",
            "tags": [
              "Event",
              "click"
            ],
            "takeaway": "Điểm cần nhớ: sự kiện người dùng là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "javascript-09",
            "title": "Kiểm tra dữ liệu biểu mẫu",
            "minutes": 13,
            "summary": "Dữ liệu người dùng nhập cần được kiểm tra trước khi sử dụng. trim() loại khoảng trắng đầu cuối; kiểm tra rỗng và định dạng giúp phản hồi rõ ràng.",
            "theory": "Dữ liệu người dùng nhập cần được kiểm tra trước khi sử dụng. trim() loại khoảng trắng đầu cuối; kiểm tra rỗng và định dạng giúp phản hồi rõ ràng. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "const email = input.value.trim();\nif (!email.includes(\"@\")) {\n  message.textContent = \"Email chưa hợp lệ\";\n}",
            "practice": "Viết kiểm tra tên không rỗng và email có ký tự @.",
            "tags": [
              "Validation",
              "Form"
            ],
            "takeaway": "Điểm cần nhớ: kiểm tra dữ liệu biểu mẫu là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      }
    ],
    "outcomes": [
      "Nắm được kiến thức cốt lõi của ngôn ngữ javascript",
      "Nắm được kiến thức cốt lõi của điều khiển và hàm",
      "Nắm được kiến thức cốt lõi của dom và tương tác"
    ],
    "price": 299000
  },
  {
    "id": "algorithm",
    "title": "Thuật toán và cấu trúc dữ liệu",
    "category": "Thuật toán",
    "level": "Trung cấp",
    "hours": 24,
    "image": "course_algorithm.svg",
    "description": "Khóa học rèn tư duy mô hình hóa bài toán, phân tích độ phức tạp và lựa chọn cấu trúc dữ liệu, thuật toán phù hợp.",
    "chapters": [
      {
        "title": "Tư duy thuật toán",
        "lessons": [
          {
            "id": "algorithm-01",
            "title": "Mô tả bài toán và thiết kế thuật toán",
            "minutes": 13,
            "summary": "Trước khi viết mã, xác định đầu vào, đầu ra, ràng buộc và các trường hợp biên. Có thể mô tả lời giải bằng ngôn ngữ tự nhiên, giả mã hoặc lưu đồ.",
            "theory": "Trước khi viết mã, xác định đầu vào, đầu ra, ràng buộc và các trường hợp biên. Có thể mô tả lời giải bằng ngôn ngữ tự nhiên, giả mã hoặc lưu đồ. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "INPUT: n\nS = 0\nFOR i = 1 TO n\n  S = S + i\nOUTPUT S",
            "practice": "Phân tích bài toán tìm số lớn nhất: xác định dữ liệu vào, ra và trường hợp n=1.",
            "tags": [
              "Phân tích",
              "Pseudocode"
            ],
            "takeaway": "Điểm cần nhớ: mô tả bài toán và thiết kế thuật toán là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "algorithm-02",
            "title": "Độ phức tạp thời gian",
            "minutes": 16,
            "summary": "Big-O mô tả tốc độ tăng của chi phí khi kích thước đầu vào tăng. Một vòng lặp qua n phần tử thường O(n); hai vòng lặp lồng nhau thường O(n²).",
            "theory": "Big-O mô tả tốc độ tăng của chi phí khi kích thước đầu vào tăng. Một vòng lặp qua n phần tử thường O(n); hai vòng lặp lồng nhau thường O(n²). Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "for (int i = 0; i < n; i++) {\n    // thao tác O(1)\n}\n// Tổng: O(n)",
            "practice": "So sánh một vòng lặp và hai vòng lặp lồng nhau khi n tăng gấp đôi.",
            "tags": [
              "Big-O",
              "Phân tích"
            ],
            "takeaway": "Điểm cần nhớ: độ phức tạp thời gian là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "algorithm-03",
            "title": "Tìm kiếm tuyến tính và nhị phân",
            "minutes": 11,
            "summary": "Tìm kiếm tuyến tính kiểm tra lần lượt, dùng được với dữ liệu bất kỳ (O(n)). Tìm kiếm nhị phân chia đôi phạm vi nhưng yêu cầu dãy đã sắp xếp (O(log n)).",
            "theory": "Tìm kiếm tuyến tính kiểm tra lần lượt, dùng được với dữ liệu bất kỳ (O(n)). Tìm kiếm nhị phân chia đôi phạm vi nhưng yêu cầu dãy đã sắp xếp (O(log n)). Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "int left = 0, right = n - 1;\nwhile (left <= right) {\n  int mid = left + (right-left)/2;\n  if (a[mid] == x) break;\n  if (a[mid] < x) left = mid + 1;\n  else right = mid - 1;\n}",
            "practice": "Nêu vì sao không thể áp dụng tìm kiếm nhị phân trực tiếp trên mảng chưa sắp xếp.",
            "tags": [
              "Searching",
              "Binary search"
            ],
            "takeaway": "Điểm cần nhớ: tìm kiếm tuyến tính và nhị phân là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Sắp xếp và cấu trúc tuyến tính",
        "lessons": [
          {
            "id": "algorithm-04",
            "title": "Các thuật toán sắp xếp cơ bản",
            "minutes": 14,
            "summary": "Bubble sort đổi chỗ cặp kề sai thứ tự; selection sort chọn phần tử nhỏ nhất; insertion sort chèn phần tử vào đoạn đã có thứ tự. Các thuật toán cơ bản thường O(n²).",
            "theory": "Bubble sort đổi chỗ cặp kề sai thứ tự; selection sort chọn phần tử nhỏ nhất; insertion sort chèn phần tử vào đoạn đã có thứ tự. Các thuật toán cơ bản thường O(n²). Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "for (int i = 0; i < n; i++)\n  for (int j = 0; j + 1 < n - i; j++)\n    if (a[j] > a[j+1]) swap(a[j], a[j+1]);",
            "practice": "Mô phỏng bubble sort với dãy 5, 1, 4, 2 và ghi lại từng lượt.",
            "tags": [
              "Sorting",
              "Bubble sort"
            ],
            "takeaway": "Điểm cần nhớ: các thuật toán sắp xếp cơ bản là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "algorithm-05",
            "title": "Mảng, danh sách liên kết và vector",
            "minutes": 17,
            "summary": "Mảng truy cập theo chỉ số nhanh O(1) nhưng kích thước cố định. vector có thể thay đổi kích thước; danh sách liên kết thuận tiện chèn/xóa khi đã có vị trí nút.",
            "theory": "Mảng truy cập theo chỉ số nhanh O(1) nhưng kích thước cố định. vector có thể thay đổi kích thước; danh sách liên kết thuận tiện chèn/xóa khi đã có vị trí nút. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "vector<int> a = {4, 2, 7};\na.push_back(9);\na.erase(a.begin() + 1);",
            "practice": "Chọn cấu trúc phù hợp cho danh sách điểm thường xuyên thêm và xóa.",
            "tags": [
              "Array",
              "Vector",
              "Linked list"
            ],
            "takeaway": "Điểm cần nhớ: mảng, danh sách liên kết và vector là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "algorithm-06",
            "title": "Ngăn xếp và hàng đợi",
            "minutes": 12,
            "summary": "Stack hoạt động theo LIFO: vào sau ra trước; queue theo FIFO: vào trước ra trước. Chúng được dùng trong undo, duyệt đồ thị và xử lý tác vụ.",
            "theory": "Stack hoạt động theo LIFO: vào sau ra trước; queue theo FIFO: vào trước ra trước. Chúng được dùng trong undo, duyệt đồ thị và xử lý tác vụ. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "stack<int> st; st.push(10); st.push(20);\ncout << st.top(); st.pop();\nqueue<int> q; q.push(10); q.push(20);",
            "practice": "Mô phỏng undo bằng stack và xếp hàng phục vụ bằng queue.",
            "tags": [
              "Stack",
              "Queue"
            ],
            "takeaway": "Điểm cần nhớ: ngăn xếp và hàng đợi là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Cấu trúc dữ liệu và vận dụng",
        "lessons": [
          {
            "id": "algorithm-07",
            "title": "Đệ quy",
            "minutes": 15,
            "summary": "Đệ quy là hàm tự gọi lại. Cần có trường hợp cơ sở để dừng và bước thu nhỏ bài toán; nếu không, lời gọi có thể kéo dài đến tràn ngăn xếp.",
            "theory": "Đệ quy là hàm tự gọi lại. Cần có trường hợp cơ sở để dừng và bước thu nhỏ bài toán; nếu không, lời gọi có thể kéo dài đến tràn ngăn xếp. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "int giaiThua(int n) {\n  if (n <= 1) return 1;\n  return n * giaiThua(n - 1);\n}",
            "practice": "Viết hàm đệ quy tính tổng 1..n và xác định trường hợp cơ sở.",
            "tags": [
              "Recursion",
              "Call stack"
            ],
            "takeaway": "Điểm cần nhớ: đệ quy là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "algorithm-08",
            "title": "Cây và duyệt cây nhị phân",
            "minutes": 10,
            "summary": "Cây gồm nút gốc, nút con và lá. Với cây nhị phân, mỗi nút có tối đa hai con; preorder, inorder và postorder khác nhau ở thứ tự thăm nút.",
            "theory": "Cây gồm nút gốc, nút con và lá. Với cây nhị phân, mỗi nút có tối đa hai con; preorder, inorder và postorder khác nhau ở thứ tự thăm nút. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "void inorder(Node* p) {\n  if (!p) return;\n  inorder(p->left);\n  cout << p->value << \" \";\n  inorder(p->right);\n}",
            "practice": "Vẽ cây 7 nút và ghi thứ tự duyệt inorder, preorder.",
            "tags": [
              "Tree",
              "Traversal"
            ],
            "takeaway": "Điểm cần nhớ: cây và duyệt cây nhị phân là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "algorithm-09",
            "title": "Đồ thị và BFS/DFS",
            "minutes": 13,
            "summary": "Đồ thị mô hình hóa đỉnh và cạnh. BFS duyệt theo từng lớp bằng queue; DFS đi sâu bằng đệ quy hoặc stack. Danh sách kề phù hợp đồ thị thưa.",
            "theory": "Đồ thị mô hình hóa đỉnh và cạnh. BFS duyệt theo từng lớp bằng queue; DFS đi sâu bằng đệ quy hoặc stack. Danh sách kề phù hợp đồ thị thưa. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "queue<int> q;\nvisited[s] = true; q.push(s);\nwhile (!q.empty()) {\n  int u=q.front(); q.pop();\n  for (int v: adj[u]) if (!visited[v]) { visited[v]=true; q.push(v); }\n}",
            "practice": "Mô hình hóa mạng bạn bè nhỏ và xác định các đỉnh BFS từ một đỉnh bắt đầu.",
            "tags": [
              "Graph",
              "BFS",
              "DFS"
            ],
            "takeaway": "Điểm cần nhớ: đồ thị và bfs/dfs là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      }
    ],
    "outcomes": [
      "Nắm được kiến thức cốt lõi của tư duy thuật toán",
      "Nắm được kiến thức cốt lõi của sắp xếp và cấu trúc tuyến tính",
      "Nắm được kiến thức cốt lõi của cấu trúc dữ liệu và vận dụng"
    ],
    "price": 359000
  },
  {
    "id": "java",
    "title": "Lập trình Java cơ bản",
    "category": "Ngôn ngữ lập trình",
    "level": "Trung cấp",
    "hours": 22,
    "image": "course_java.svg",
    "description": "Khóa học giới thiệu Java, cú pháp hướng đối tượng, lớp/đối tượng, đóng gói, kế thừa và xử lý ngoại lệ ở mức nhập môn.",
    "chapters": [
      {
        "title": "Nền tảng Java",
        "lessons": [
          {
            "id": "java-01",
            "title": "JDK, JVM và chương trình đầu tiên",
            "minutes": 13,
            "summary": "JDK cung cấp công cụ phát triển; javac biên dịch mã nguồn thành bytecode; JVM thực thi bytecode trên các nền tảng hỗ trợ.",
            "theory": "JDK cung cấp công cụ phát triển; javac biên dịch mã nguồn thành bytecode; JVM thực thi bytecode trên các nền tảng hỗ trợ. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello Java\");\n  }\n}",
            "practice": "Phân biệt vai trò JDK, JVM và bytecode bằng sơ đồ luồng biên dịch.",
            "tags": [
              "JDK",
              "JVM"
            ],
            "takeaway": "Điểm cần nhớ: jdk, jvm và chương trình đầu tiên là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "java-02",
            "title": "Biến và kiểu dữ liệu",
            "minutes": 16,
            "summary": "Java là ngôn ngữ định kiểu tĩnh. Kiểu nguyên thủy gồm int, long, double, boolean, char; String là lớp dùng để biểu diễn văn bản.",
            "theory": "Java là ngôn ngữ định kiểu tĩnh. Kiểu nguyên thủy gồm int, long, double, boolean, char; String là lớp dùng để biểu diễn văn bản. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "int tuoi = 20;\ndouble diem = 8.75;\nboolean dat = diem >= 5;\nString ten = \"Mai\";",
            "practice": "Khai báo thông tin sinh viên và chọn kiểu phù hợp cho từng thuộc tính.",
            "tags": [
              "Types",
              "String"
            ],
            "takeaway": "Điểm cần nhớ: biến và kiểu dữ liệu là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "java-03",
            "title": "Nhập xuất và biểu thức",
            "minutes": 11,
            "summary": "System.out.print/println xuất dữ liệu. Scanner có thể đọc dữ liệu từ bàn phím; nextInt đọc số nguyên, nextLine đọc cả dòng và cần lưu ý bộ đệm.",
            "theory": "System.out.print/println xuất dữ liệu. Scanner có thể đọc dữ liệu từ bàn phím; nextInt đọc số nguyên, nextLine đọc cả dòng và cần lưu ý bộ đệm. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "Scanner sc = new Scanner(System.in);\nint a = sc.nextInt();\nint b = sc.nextInt();\nSystem.out.println(a + b);",
            "practice": "Viết chương trình nhập hai số và xuất tổng, tích.",
            "tags": [
              "Scanner",
              "I/O"
            ],
            "takeaway": "Điểm cần nhớ: nhập xuất và biểu thức là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Điều khiển và phương thức",
        "lessons": [
          {
            "id": "java-04",
            "title": "Điều kiện và switch",
            "minutes": 14,
            "summary": "if/else xử lý điều kiện logic; switch chọn nhánh theo giá trị. Với switch expression ở phiên bản mới có cú pháp khác, khóa học dùng switch statement phổ biến.",
            "theory": "if/else xử lý điều kiện logic; switch chọn nhánh theo giá trị. Với switch expression ở phiên bản mới có cú pháp khác, khóa học dùng switch statement phổ biến. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "if (n % 2 == 0) {\n  System.out.println(\"CHAN\");\n} else {\n  System.out.println(\"LE\");\n}",
            "practice": "Phân loại điểm theo nhiều khoảng bằng if/else.",
            "tags": [
              "if",
              "switch"
            ],
            "takeaway": "Điểm cần nhớ: điều kiện và switch là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "java-05",
            "title": "Vòng lặp và mảng",
            "minutes": 17,
            "summary": "for, while và do-while lặp theo các điều kiện khác nhau. Mảng Java có kích thước cố định và truy cập phần tử qua chỉ số từ 0.",
            "theory": "for, while và do-while lặp theo các điều kiện khác nhau. Mảng Java có kích thước cố định và truy cập phần tử qua chỉ số từ 0. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "int[] a = {3, 8, 2};\nint max = a[0];\nfor (int x : a) if (x > max) max = x;",
            "practice": "Tìm phần tử lớn nhất và tính trung bình của mảng số nguyên.",
            "tags": [
              "Loops",
              "Array"
            ],
            "takeaway": "Điểm cần nhớ: vòng lặp và mảng là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "java-06",
            "title": "Phương thức và nạp chồng",
            "minutes": 12,
            "summary": "Phương thức xác định hành vi có thể gọi lại. Nạp chồng cho phép nhiều phương thức cùng tên nhưng khác danh sách tham số; kiểu trả về đơn thuần không đủ để phân biệt.",
            "theory": "Phương thức xác định hành vi có thể gọi lại. Nạp chồng cho phép nhiều phương thức cùng tên nhưng khác danh sách tham số; kiểu trả về đơn thuần không đủ để phân biệt. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "static int tong(int a, int b) { return a + b; }\nstatic double tong(double a, double b) { return a + b; }",
            "practice": "Viết các phương thức tính diện tích hình vuông và hình chữ nhật.",
            "tags": [
              "Method",
              "Overloading"
            ],
            "takeaway": "Điểm cần nhớ: phương thức và nạp chồng là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Lập trình hướng đối tượng",
        "lessons": [
          {
            "id": "java-07",
            "title": "Lớp và đối tượng",
            "minutes": 15,
            "summary": "Lớp là khuôn mô tả thuộc tính và hành vi; đối tượng là thể hiện cụ thể của lớp. Từ khóa new tạo đối tượng và constructor khởi tạo trạng thái.",
            "theory": "Lớp là khuôn mô tả thuộc tính và hành vi; đối tượng là thể hiện cụ thể của lớp. Từ khóa new tạo đối tượng và constructor khởi tạo trạng thái. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "class SinhVien {\n  String ten;\n  SinhVien(String ten) { this.ten = ten; }\n}\nSinhVien sv = new SinhVien(\"An\");",
            "practice": "Tạo lớp Sach gồm tên sách, tác giả và phương thức hiển thị thông tin.",
            "tags": [
              "Class",
              "Object"
            ],
            "takeaway": "Điểm cần nhớ: lớp và đối tượng là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "java-08",
            "title": "Đóng gói và phạm vi truy cập",
            "minutes": 10,
            "summary": "Đóng gói bảo vệ trạng thái bên trong đối tượng. Thuộc tính thường để private; phương thức public cung cấp cách truy cập có kiểm soát.",
            "theory": "Đóng gói bảo vệ trạng thái bên trong đối tượng. Thuộc tính thường để private; phương thức public cung cấp cách truy cập có kiểm soát. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "class TaiKhoan {\n  private double soDu;\n  public double getSoDu() { return soDu; }\n  public void nap(double tien) { if (tien > 0) soDu += tien; }\n}",
            "practice": "Bổ sung kiểm tra số tiền hợp lệ cho lớp tài khoản.",
            "tags": [
              "Encapsulation",
              "private"
            ],
            "takeaway": "Điểm cần nhớ: đóng gói và phạm vi truy cập là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "java-09",
            "title": "Kế thừa và đa hình",
            "minutes": 13,
            "summary": "Kế thừa dùng extends để lớp con nhận thành phần từ lớp cha. Ghi đè phương thức tạo hành vi chuyên biệt; đa hình cho phép tham chiếu lớp cha trỏ đến đối tượng lớp con.",
            "theory": "Kế thừa dùng extends để lớp con nhận thành phần từ lớp cha. Ghi đè phương thức tạo hành vi chuyên biệt; đa hình cho phép tham chiếu lớp cha trỏ đến đối tượng lớp con. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "class Animal { void sound() { System.out.println(\"...\"); } }\nclass Dog extends Animal {\n  @Override void sound() { System.out.println(\"Gau\"); }\n}",
            "practice": "Tạo lớp NhanVien và NhanVienPartTime ghi đè phương thức tính lương.",
            "tags": [
              "Inheritance",
              "Polymorphism"
            ],
            "takeaway": "Điểm cần nhớ: kế thừa và đa hình là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      }
    ],
    "outcomes": [
      "Nắm được kiến thức cốt lõi của nền tảng java",
      "Nắm được kiến thức cốt lõi của điều khiển và phương thức",
      "Nắm được kiến thức cốt lõi của lập trình hướng đối tượng"
    ],
    "price": 329000
  },
  {
    "id": "database",
    "title": "SQL và quản trị cơ sở dữ liệu",
    "category": "Cơ sở dữ liệu",
    "level": "Cơ bản",
    "hours": 16,
    "image": "course_database.svg",
    "description": "Khóa học trình bày cách tổ chức dữ liệu quan hệ, thiết kế bảng, khóa, truy vấn SQL, kết hợp bảng và cập nhật dữ liệu có kiểm soát.",
    "chapters": [
      {
        "title": "Cơ sở dữ liệu quan hệ",
        "lessons": [
          {
            "id": "database-01",
            "title": "Cơ sở dữ liệu và bảng",
            "minutes": 13,
            "summary": "Cơ sở dữ liệu lưu trữ dữ liệu có tổ chức. Trong mô hình quan hệ, bảng gồm hàng (bản ghi) và cột (thuộc tính); mỗi cột có kiểu dữ liệu xác định.",
            "theory": "Cơ sở dữ liệu lưu trữ dữ liệu có tổ chức. Trong mô hình quan hệ, bảng gồm hàng (bản ghi) và cột (thuộc tính); mỗi cột có kiểu dữ liệu xác định. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "CREATE TABLE SinhVien (\n  MaSV VARCHAR(10),\n  HoTen NVARCHAR(100),\n  NamSinh INT\n);",
            "practice": "Thiết kế bảng SinhVien với mã, họ tên, ngày sinh và email.",
            "tags": [
              "Database",
              "Table"
            ],
            "takeaway": "Điểm cần nhớ: cơ sở dữ liệu và bảng là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "database-02",
            "title": "Khóa chính và khóa ngoại",
            "minutes": 16,
            "summary": "Khóa chính định danh duy nhất mỗi bản ghi và không được NULL. Khóa ngoại tham chiếu khóa chính/khóa duy nhất ở bảng khác, duy trì tính toàn vẹn tham chiếu.",
            "theory": "Khóa chính định danh duy nhất mỗi bản ghi và không được NULL. Khóa ngoại tham chiếu khóa chính/khóa duy nhất ở bảng khác, duy trì tính toàn vẹn tham chiếu. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "CREATE TABLE Lop (MaLop VARCHAR(10) PRIMARY KEY, TenLop NVARCHAR(50));\nCREATE TABLE SinhVien (MaSV VARCHAR(10) PRIMARY KEY, MaLop VARCHAR(10) REFERENCES Lop(MaLop));",
            "practice": "Giải thích quan hệ một-nhiều giữa bảng Lớp và SinhVien.",
            "tags": [
              "Primary key",
              "Foreign key"
            ],
            "takeaway": "Điểm cần nhớ: khóa chính và khóa ngoại là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "database-03",
            "title": "Chuẩn hóa dữ liệu",
            "minutes": 11,
            "summary": "Chuẩn hóa giảm dư thừa và bất thường khi thêm, sửa, xóa. 1NF yêu cầu giá trị nguyên tố; 2NF loại phụ thuộc bộ phận trên khóa ghép; 3NF hạn chế phụ thuộc bắc cầu.",
            "theory": "Chuẩn hóa giảm dư thừa và bất thường khi thêm, sửa, xóa. 1NF yêu cầu giá trị nguyên tố; 2NF loại phụ thuộc bộ phận trên khóa ghép; 3NF hạn chế phụ thuộc bắc cầu. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "-- Tách thông tin lớp ra bảng Lop\n-- SinhVien chỉ lưu MaLop làm khóa ngoại",
            "practice": "Phát hiện dữ liệu lặp trong một bảng đăng ký môn và đề xuất tách bảng.",
            "tags": [
              "Normalization",
              "1NF",
              "3NF"
            ],
            "takeaway": "Điểm cần nhớ: chuẩn hóa dữ liệu là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Truy vấn dữ liệu",
        "lessons": [
          {
            "id": "database-04",
            "title": "SELECT và WHERE",
            "minutes": 14,
            "summary": "SELECT chọn cột cần xem; FROM xác định bảng; WHERE lọc bản ghi. Dùng bí danh AS để đặt tên cột dễ đọc và tránh lấy * khi không cần.",
            "theory": "SELECT chọn cột cần xem; FROM xác định bảng; WHERE lọc bản ghi. Dùng bí danh AS để đặt tên cột dễ đọc và tránh lấy * khi không cần. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "SELECT HoTen, NamSinh\nFROM SinhVien\nWHERE NamSinh >= 2005;",
            "practice": "Lấy danh sách sinh viên sinh từ năm 2005 trở đi.",
            "tags": [
              "SELECT",
              "WHERE"
            ],
            "takeaway": "Điểm cần nhớ: select và where là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "database-05",
            "title": "Sắp xếp và nhóm dữ liệu",
            "minutes": 17,
            "summary": "ORDER BY sắp xếp kết quả; GROUP BY gom bản ghi theo nhóm; HAVING lọc nhóm sau khi tổng hợp. COUNT, SUM, AVG, MIN, MAX là hàm tổng hợp phổ biến.",
            "theory": "ORDER BY sắp xếp kết quả; GROUP BY gom bản ghi theo nhóm; HAVING lọc nhóm sau khi tổng hợp. COUNT, SUM, AVG, MIN, MAX là hàm tổng hợp phổ biến. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "SELECT MaLop, COUNT(*) AS SoSV\nFROM SinhVien\nGROUP BY MaLop\nHAVING COUNT(*) > 20;",
            "practice": "Đếm số sinh viên theo lớp và chỉ hiển thị lớp có trên 20 người.",
            "tags": [
              "GROUP BY",
              "Aggregate"
            ],
            "takeaway": "Điểm cần nhớ: sắp xếp và nhóm dữ liệu là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "database-06",
            "title": "JOIN kết hợp bảng",
            "minutes": 12,
            "summary": "JOIN kết hợp hàng từ nhiều bảng theo điều kiện liên hệ. INNER JOIN lấy phần khớp; LEFT JOIN giữ toàn bộ hàng bên trái kể cả khi không có hàng tương ứng.",
            "theory": "JOIN kết hợp hàng từ nhiều bảng theo điều kiện liên hệ. INNER JOIN lấy phần khớp; LEFT JOIN giữ toàn bộ hàng bên trái kể cả khi không có hàng tương ứng. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "SELECT sv.HoTen, l.TenLop\nFROM SinhVien sv\nINNER JOIN Lop l ON sv.MaLop = l.MaLop;",
            "practice": "Liệt kê họ tên sinh viên cùng tên lớp tương ứng.",
            "tags": [
              "JOIN",
              "INNER JOIN"
            ],
            "takeaway": "Điểm cần nhớ: join kết hợp bảng là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Thao tác và an toàn dữ liệu",
        "lessons": [
          {
            "id": "database-07",
            "title": "INSERT, UPDATE và DELETE",
            "minutes": 15,
            "summary": "INSERT thêm bản ghi; UPDATE sửa dữ liệu; DELETE xóa bản ghi. Luôn kiểm tra điều kiện WHERE trước khi cập nhật hoặc xóa để tránh tác động toàn bảng.",
            "theory": "INSERT thêm bản ghi; UPDATE sửa dữ liệu; DELETE xóa bản ghi. Luôn kiểm tra điều kiện WHERE trước khi cập nhật hoặc xóa để tránh tác động toàn bảng. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "UPDATE SinhVien\nSET HoTen = N'Nguyen An'\nWHERE MaSV = \"SV01\";",
            "practice": "Viết lệnh thêm sinh viên, cập nhật email và xóa bản ghi theo mã.",
            "tags": [
              "INSERT",
              "UPDATE",
              "DELETE"
            ],
            "takeaway": "Điểm cần nhớ: insert, update và delete là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "database-08",
            "title": "Giao dịch và tính ACID",
            "minutes": 10,
            "summary": "Giao dịch nhóm nhiều thao tác thành một đơn vị. ACID gồm tính nguyên tử, nhất quán, cô lập và bền vững; COMMIT xác nhận, ROLLBACK hoàn tác.",
            "theory": "Giao dịch nhóm nhiều thao tác thành một đơn vị. ACID gồm tính nguyên tử, nhất quán, cô lập và bền vững; COMMIT xác nhận, ROLLBACK hoàn tác. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "BEGIN TRANSACTION;\nUPDATE TaiKhoan SET SoDu = SoDu - 100 WHERE MaTK = 1;\nUPDATE TaiKhoan SET SoDu = SoDu + 100 WHERE MaTK = 2;\nCOMMIT;",
            "practice": "Phân tích vì sao chuyển tiền cần thực hiện trong một giao dịch.",
            "tags": [
              "Transaction",
              "ACID"
            ],
            "takeaway": "Điểm cần nhớ: giao dịch và tính acid là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "database-09",
            "title": "Chỉ mục và bảo mật truy vấn",
            "minutes": 13,
            "summary": "Index có thể tăng tốc tìm kiếm nhưng làm tốn dung lượng và khiến thao tác ghi thêm chi phí. Truy vấn có tham số giúp hạn chế SQL injection; chỉ cấp quyền cần thiết.",
            "theory": "Index có thể tăng tốc tìm kiếm nhưng làm tốn dung lượng và khiến thao tác ghi thêm chi phí. Truy vấn có tham số giúp hạn chế SQL injection; chỉ cấp quyền cần thiết. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "CREATE INDEX IX_SinhVien_MaLop ON SinhVien(MaLop);\n-- Ưu tiên truy vấn có tham số trong ứng dụng",
            "practice": "Chọn cột phù hợp để lập chỉ mục và giải thích vì sao không nối chuỗi đầu vào vào SQL.",
            "tags": [
              "Index",
              "Security"
            ],
            "takeaway": "Điểm cần nhớ: chỉ mục và bảo mật truy vấn là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      }
    ],
    "outcomes": [
      "Nắm được kiến thức cốt lõi của cơ sở dữ liệu quan hệ",
      "Nắm được kiến thức cốt lõi của truy vấn dữ liệu",
      "Nắm được kiến thức cốt lõi của thao tác và an toàn dữ liệu"
    ],
    "price": 299000
  },
  {
    "id": "ai",
    "title": "Nhập môn trí tuệ nhân tạo",
    "category": "Trí tuệ nhân tạo",
    "level": "Trung cấp",
    "hours": 30,
    "image": "course_ai.svg",
    "description": "Khóa học nhập môn AI theo hướng khái niệm và ứng dụng: dữ liệu, học máy, đánh giá mô hình, mạng nơ-ron và trách nhiệm khi triển khai.",
    "chapters": [
      {
        "title": "Tổng quan trí tuệ nhân tạo",
        "lessons": [
          {
            "id": "ai-01",
            "title": "AI, Machine Learning và Deep Learning",
            "minutes": 13,
            "summary": "AI là lĩnh vực xây dựng hệ thống thực hiện nhiệm vụ cần năng lực thông minh. Machine Learning học quy luật từ dữ liệu; Deep Learning dùng mạng nơ-ron nhiều lớp.",
            "theory": "AI là lĩnh vực xây dựng hệ thống thực hiện nhiệm vụ cần năng lực thông minh. Machine Learning học quy luật từ dữ liệu; Deep Learning dùng mạng nơ-ron nhiều lớp. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "AI\n └── Machine Learning\n      └── Deep Learning",
            "practice": "Phân biệt AI dựa trên luật với mô hình học từ dữ liệu qua ví dụ phân loại email.",
            "tags": [
              "AI",
              "ML",
              "DL"
            ],
            "takeaway": "Điểm cần nhớ: ai, machine learning và deep learning là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "ai-02",
            "title": "Dữ liệu và đặc trưng",
            "minutes": 16,
            "summary": "Dữ liệu gồm mẫu và thuộc tính. Feature là thông tin đầu vào mô hình; label là đáp án mục tiêu trong học có giám sát. Chất lượng, tính đại diện và nhãn sai ảnh hưởng kết quả.",
            "theory": "Dữ liệu gồm mẫu và thuộc tính. Feature là thông tin đầu vào mô hình; label là đáp án mục tiêu trong học có giám sát. Chất lượng, tính đại diện và nhãn sai ảnh hưởng kết quả. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "X = [[tuoi, so_gio_hoc], [18, 2], [20, 5]]\ny = [\"chua_dat\", \"dat\"]",
            "practice": "Đề xuất đặc trưng và nhãn cho bài toán dự đoán học sinh có hoàn thành khóa học.",
            "tags": [
              "Dataset",
              "Feature",
              "Label"
            ],
            "takeaway": "Điểm cần nhớ: dữ liệu và đặc trưng là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "ai-03",
            "title": "Các loại bài toán học máy",
            "minutes": 11,
            "summary": "Học có giám sát dùng dữ liệu có nhãn; không giám sát tìm cấu trúc trong dữ liệu chưa gán nhãn; học tăng cường học qua tương tác và phần thưởng.",
            "theory": "Học có giám sát dùng dữ liệu có nhãn; không giám sát tìm cấu trúc trong dữ liệu chưa gán nhãn; học tăng cường học qua tương tác và phần thưởng. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "Phân loại: dự đoán nhãn\nHồi quy: dự đoán số\nPhân cụm: tìm nhóm",
            "practice": "Xếp các ví dụ lọc thư rác, dự đoán giá nhà và phân nhóm khách hàng vào đúng loại.",
            "tags": [
              "Supervised",
              "Unsupervised",
              "RL"
            ],
            "takeaway": "Điểm cần nhớ: các loại bài toán học máy là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Quy trình xây dựng mô hình",
        "lessons": [
          {
            "id": "ai-04",
            "title": "Làm sạch và chuẩn bị dữ liệu",
            "minutes": 14,
            "summary": "Tiền xử lý có thể gồm xử lý giá trị thiếu, trùng lặp, chuẩn hóa định dạng và mã hóa biến phân loại. Không được dùng thông tin tập kiểm tra để học quy tắc tiền xử lý.",
            "theory": "Tiền xử lý có thể gồm xử lý giá trị thiếu, trùng lặp, chuẩn hóa định dạng và mã hóa biến phân loại. Không được dùng thông tin tập kiểm tra để học quy tắc tiền xử lý. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "# Ví dụ minh họa\ndf = df.drop_duplicates()\ndf[\"tuoi\"] = df[\"tuoi\"].fillna(df[\"tuoi\"].median())",
            "practice": "Nêu cách xử lý một cột tuổi có giá trị thiếu và ngoại lệ.",
            "tags": [
              "Preprocessing",
              "Missing data"
            ],
            "takeaway": "Điểm cần nhớ: làm sạch và chuẩn bị dữ liệu là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "ai-05",
            "title": "Chia tập train, validation, test",
            "minutes": 17,
            "summary": "Train dùng để học tham số; validation hỗ trợ chọn mô hình/siêu tham số; test đánh giá cuối cùng trên dữ liệu chưa dùng trong quá trình chọn mô hình.",
            "theory": "Train dùng để học tham số; validation hỗ trợ chọn mô hình/siêu tham số; test đánh giá cuối cùng trên dữ liệu chưa dùng trong quá trình chọn mô hình. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)",
            "practice": "Giải thích vì sao không nên điều chỉnh mô hình liên tục dựa trên tập test.",
            "tags": [
              "Train",
              "Validation",
              "Test"
            ],
            "takeaway": "Điểm cần nhớ: chia tập train, validation, test là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "ai-06",
            "title": "Mô hình baseline và huấn luyện",
            "minutes": 12,
            "summary": "Baseline là mốc đơn giản để so sánh. Huấn luyện điều chỉnh tham số nhằm giảm hàm mất mát; cần so sánh với baseline để biết mô hình có thực sự hữu ích.",
            "theory": "Baseline là mốc đơn giản để so sánh. Huấn luyện điều chỉnh tham số nhằm giảm hàm mất mát; cần so sánh với baseline để biết mô hình có thực sự hữu ích. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "from sklearn.dummy import DummyClassifier\nmodel = DummyClassifier(strategy=\"most_frequent\")\nmodel.fit(X_train, y_train)",
            "practice": "Đề xuất baseline cho bài toán dự đoán học sinh có hoàn thành khóa học.",
            "tags": [
              "Baseline",
              "Training"
            ],
            "takeaway": "Điểm cần nhớ: mô hình baseline và huấn luyện là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      },
      {
        "title": "Đánh giá và ứng dụng",
        "lessons": [
          {
            "id": "ai-07",
            "title": "Chỉ số đánh giá phân loại",
            "minutes": 15,
            "summary": "Accuracy là tỷ lệ dự đoán đúng; precision đo độ chính xác trong các dự đoán dương; recall đo tỷ lệ phát hiện được mẫu dương; F1 cân bằng precision và recall.",
            "theory": "Accuracy là tỷ lệ dự đoán đúng; precision đo độ chính xác trong các dự đoán dương; recall đo tỷ lệ phát hiện được mẫu dương; F1 cân bằng precision và recall. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "from sklearn.metrics import classification_report\nprint(classification_report(y_test, y_pred))",
            "practice": "Trong phát hiện bệnh, vì sao recall có thể quan trọng hơn accuracy?",
            "tags": [
              "Accuracy",
              "Precision",
              "Recall"
            ],
            "takeaway": "Điểm cần nhớ: chỉ số đánh giá phân loại là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "ai-08",
            "title": "Quá khớp và khái quát hóa",
            "minutes": 10,
            "summary": "Overfitting xảy ra khi mô hình học quá sát dữ liệu huấn luyện và hoạt động kém trên dữ liệu mới. Có thể giảm bằng dữ liệu phù hợp, regularization, mô hình đơn giản hơn và kiểm định chéo.",
            "theory": "Overfitting xảy ra khi mô hình học quá sát dữ liệu huấn luyện và hoạt động kém trên dữ liệu mới. Có thể giảm bằng dữ liệu phù hợp, regularization, mô hình đơn giản hơn và kiểm định chéo. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "Sai số train thấp + sai số test cao\n→ dấu hiệu overfitting",
            "practice": "Đọc hai đường learning curve và nhận diện dấu hiệu quá khớp.",
            "tags": [
              "Overfitting",
              "Generalization"
            ],
            "takeaway": "Điểm cần nhớ: quá khớp và khái quát hóa là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          },
          {
            "id": "ai-09",
            "title": "Đạo đức, thiên lệch và triển khai AI",
            "minutes": 13,
            "summary": "Mô hình có thể kế thừa thiên lệch từ dữ liệu. Cần xem xét quyền riêng tư, khả năng giải thích, giám sát con người, bảo mật và tác động đến nhóm người dùng khác nhau.",
            "theory": "Mô hình có thể kế thừa thiên lệch từ dữ liệu. Cần xem xét quyền riêng tư, khả năng giải thích, giám sát con người, bảo mật và tác động đến nhóm người dùng khác nhau. Trong thực tế, hãy xác định rõ dữ liệu đầu vào, kết quả mong đợi và trường hợp biên trước khi áp dụng kiến thức. Sau đó chia vấn đề thành các bước nhỏ, kiểm tra từng bước bằng ví dụ cụ thể.",
            "code": "Quy trình rà soát:\nDữ liệu → Mô hình → Đánh giá công bằng → Giám sát",
            "practice": "Phân tích rủi ro khi dùng AI tự động sàng lọc hồ sơ học bổng.",
            "tags": [
              "Bias",
              "Privacy",
              "Responsible AI"
            ],
            "takeaway": "Điểm cần nhớ: đạo đức, thiên lệch và triển khai ai là kiến thức nền để bạn tiếp tục giải quyết các bài toán trong chương này. Hãy tự viết lại ví dụ và thử thay đổi dữ liệu để quan sát kết quả."
          }
        ]
      }
    ],
    "outcomes": [
      "Nắm được kiến thức cốt lõi của tổng quan trí tuệ nhân tạo",
      "Nắm được kiến thức cốt lõi của quy trình xây dựng mô hình",
      "Nắm được kiến thức cốt lõi của đánh giá và ứng dụng"
    ],
    "price": 399000
  }
];
