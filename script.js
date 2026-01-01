// メモを管理するクラス
class MemoApp {
    constructor() {
        this.memos = this.loadMemos();
        this.init();
    }

    // 初期化
    init() {
        this.renderMemos();
        this.setupEventListeners();
    }

    // イベントリスナーの設定
    setupEventListeners() {
        document.getElementById('addMemo').addEventListener('click', () => this.addMemo());

        // Enterキーでメモを追加（Shift+Enterは改行）
        document.getElementById('memoContent').addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.addMemo();
            }
        });
    }

    // メモを追加
    addMemo() {
        const title = document.getElementById('memoTitle').value.trim();
        const content = document.getElementById('memoContent').value.trim();

        if (!content) {
            alert('メモの内容を入力してください！');
            return;
        }

        const memo = {
            id: Date.now(),
            title: title || '無題のメモ',
            content: content,
            date: new Date().toLocaleString('ja-JP')
        };

        this.memos.unshift(memo);
        this.saveMemos();
        this.renderMemos();

        // 入力フィールドをクリア
        document.getElementById('memoTitle').value = '';
        document.getElementById('memoContent').value = '';
        document.getElementById('memoTitle').focus();
    }

    // メモを削除
    deleteMemo(id) {
        if (confirm('このメモを削除しますか？')) {
            this.memos = this.memos.filter(memo => memo.id !== id);
            this.saveMemos();
            this.renderMemos();
        }
    }

    // メモを表示
    renderMemos() {
        const container = document.getElementById('memoContainer');

        if (this.memos.length === 0) {
            container.innerHTML = '<div class="empty-message">まだメモがありません。新しいメモを追加してください！</div>';
            return;
        }

        container.innerHTML = this.memos.map(memo => `
            <div class="memo-item">
                <h3>${this.escapeHtml(memo.title)}</h3>
                <div class="memo-date">${memo.date}</div>
                <p>${this.escapeHtml(memo.content)}</p>
                <button onclick="app.deleteMemo(${memo.id})">削除</button>
            </div>
        `).join('');
    }

    // HTMLエスケープ処理
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ローカルストレージに保存
    saveMemos() {
        localStorage.setItem('memos', JSON.stringify(this.memos));
    }

    // ローカルストレージから読み込み
    loadMemos() {
        const saved = localStorage.getItem('memos');
        return saved ? JSON.parse(saved) : [];
    }
}

// アプリを起動
const app = new MemoApp();
