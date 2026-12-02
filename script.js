
// 観光スポットのデータ（架空のダミーデータ）
const spots = [

    {
        name: "青空展望台",
        prefecture: "北海道",
        genre: "自然・景色",
        rating: 5,
        price: 500
    },
    {
        name: "雪花ミュージアム",
        prefecture: "北海道",
        genre: "博物館",
        rating: 4,
        price: 800
    },
    {
        name: "桜川公園",
        prefecture: "青森県",
        genre: "公園",
        rating: 4,
        price: 0
    },
    {
        name: "みちのく歴史館",
        prefecture: "岩手県",
        genre: "歴史・文化",
        rating: 5,
        price: 600
    },
    {
        name: "杜のガーデン",
        prefecture: "宮城県",
        genre: "自然・景色",
        rating: 3,
        price: 300
    },
    {
        name: "秋風アート美術館",
        prefecture: "秋田県",
        genre: "美術館",
        rating: 4,
        price: 1000
    },
    {
        name: "山形フルーツパーク",
        prefecture: "山形県",
        genre: "体験施設",
        rating: 5,
        price: 700
    },
    {
        name: "白波水族館",
        prefecture: "福島県",
        genre: "水族館",
        rating: 4,
        price: 1200
    },
    {
        name: "つくば科学広場",
        prefecture: "茨城県",
        genre: "科学館",
        rating: 5,
        price: 500
    },
    {
        name: "日光風景庭園",
        prefecture: "栃木県",
        genre: "庭園",
        rating: 4,
        price: 400
    },
    {
        name: "赤城自然公園",
        prefecture: "群馬県",
        genre: "自然・景色",
        rating: 3,
        price: 0
    },
    {
        name: "武蔵歴史資料館",
        prefecture: "埼玉県",
        genre: "歴史・文化",
        rating: 4,
        price: 500
    },
    {
        name: "海風テーマパーク",
        prefecture: "千葉県",
        genre: "テーマパーク",
        rating: 5,
        price: 1800
    },
    {
        name: "東京未来タワー",
        prefecture: "東京都",
        genre: "展望台",
        rating: 5,
        price: 1500
    },
    {
        name: "横浜アート館",
        prefecture: "神奈川県",
        genre: "美術館",
        rating: 4,
        price: 900
    },
    {
        name: "越後温泉郷",
        prefecture: "新潟県",
        genre: "温泉",
        rating: 5,
        price: 1000
    },
    {
        name: "立山自然体験館",
        prefecture: "富山県",
        genre: "体験施設",
        rating: 4,
        price: 600
    },
    {
        name: "金沢文化庭園",
        prefecture: "石川県",
        genre: "庭園",
        rating: 5,
        price: 700
    },
    {
        name: "福井恐竜ワールド",
        prefecture: "福井県",
        genre: "博物館",
        rating: 5,
        price: 1300
    },
    {
        name: "富士見湖公園",
        prefecture: "山梨県",
        genre: "公園",
        rating: 4,
        price: 0
    },
    {
        name: "信州星空展望台",
        prefecture: "長野県",
        genre: "自然・景色",
        rating: 5,
        price: 500
    },
    {
        name: "岐阜伝統文化館",
        prefecture: "岐阜県",
        genre: "歴史・文化",
        rating: 3,
        price: 400
    },
    {
        name: "静岡海洋水族館",
        prefecture: "静岡県",
        genre: "水族館",
        rating: 4,
        price: 1400
    },
    {
        name: "名古屋科学パーク",
        prefecture: "愛知県",
        genre: "科学館",
        rating: 5,
        price: 800
    }

];


// ページが読み込まれたら実行
$(document).ready(function() {

    // DataTablesで表を作成
    $("#spotTable").DataTable({

        // JavaScriptの配列データを使用
        data: spots,

        // 表示するデータの項目を設定
        columns: [
            { data: "name", title: "スポット名" },
            { data: "prefecture", title: "都道府県" },
            { data: "genre", title: "ジャンル" },

            {
                data: "rating",
                title: "評価（1～5）",
                render: function(data, type) {
                    if (type === "display") {
                        return data + " / 5";
                    }
                    return data;
                }
            },

            {
                data: "price",
                title: "入場料金",
                render: function(data, type) {
                    if (type === "display") {
                        if (data === 0) {
                            return "無料";
                        }
                        return data.toLocaleString("ja-JP") + "円";
                    }
                    return data;
                }
            }
        ],

        // 最初の並び順（スポット名の昇順）
        order: [[0, "asc"]],

        // 1ページに表示する件数
        pageLength: 10,

        // 表示件数の選択肢
        lengthMenu: [5, 10, 20, 25],

        // 日本語表示
        language: {
            search: "検索：",
            lengthMenu: "_MENU_ 件表示",
            info: "_TOTAL_ 件中 _START_ ～ _END_ 件を表示",
            infoEmpty: "0 件中 0 ～ 0 件を表示",
            infoFiltered: "（全 _MAX_ 件から絞り込み）",
            zeroRecords: "該当するデータがありません",
            emptyTable: "データがありません",
            paginate: {
                first: "最初",
                last: "最後",
                next: "次へ",
                previous: "前へ"
            }
        }

    });

});
