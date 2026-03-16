"use client";

import { useState, useRef } from "react";
import Image from "next/image";

type Todo = {
  id: string;
  text: string;
  completed: boolean;
  removing?: boolean;
};

const DECO = ["✦", "✿", "◇", "✧", "♡", "☆", "◈", "✾"];

function randomDeco() {
  return DECO[Math.floor(Math.random() * DECO.length)];
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: "1", text: "お気に入りのカフェに行く", completed: false },
    { id: "2", text: "新しいネイルを試す", completed: true },
  ]);
  const [input, setInput] = useState("");
  const [shake, setShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      inputRef.current?.focus();
      return;
    }
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: trimmed,
      completed: false,
    };
    setTodos((prev) => [newTodo, ...prev]);
    setInput("");
    inputRef.current?.focus();
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const removeTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, removing: true } : t))
    );
    setTimeout(() => {
      setTodos((prev) => prev.filter((t) => t.id !== id));
    }, 200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") addTodo();
  };

  const remaining = todos.filter((t) => !t.completed).length;
  const total = todos.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-yume-pink-light via-yume-lavender-light to-yume-mint-light flex items-center justify-center p-4">
      {/* 背景の装飾 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none select-none">
        <span className="absolute top-[8%] left-[7%] text-4xl opacity-20 animate-float text-yume-pink-deep">✿</span>
        <span className="absolute top-[15%] right-[10%] text-3xl opacity-20 animate-float text-yume-lavender" style={{ animationDelay: "0.8s" }}>✦</span>
        <span className="absolute top-[40%] left-[4%] text-2xl opacity-15 animate-float text-yume-mint" style={{ animationDelay: "1.5s" }}>♡</span>
        <span className="absolute bottom-[20%] right-[6%] text-4xl opacity-20 animate-float text-yume-peach" style={{ animationDelay: "0.4s" }}>☆</span>
        <span className="absolute bottom-[8%] left-[12%] text-3xl opacity-20 animate-float text-yume-pink" style={{ animationDelay: "1.2s" }}>✧</span>
        <span className="absolute top-[65%] right-[15%] text-2xl opacity-15 animate-float text-yume-lavender" style={{ animationDelay: "2s" }}>◇</span>
      </div>

      <div className="w-full max-w-md">
        {/* ヘッダーカード */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-yume-lg p-6 mb-4 text-center border border-white/80">
          <div className="mb-2 animate-float flex justify-center">
            <Image src="/usa.png" alt="" width={80} height={80} className="object-contain" />
          </div>
          <h1 className="text-2xl font-rounded font-bold text-pink-400 tracking-wide">
            ゆめかわ ToDoリスト
          </h1>
          <p className="text-sm text-pink-300 mt-1 font-rounded">
            {total === 0
              ? "タスクを追加してね ✿"
              : remaining === 0
              ? `全部おわったよ！ えらい！ ✦ (${total}件)`
              : `あと ${remaining} 件 / 全 ${total} 件 ♡`}
          </p>
        </div>

        {/* 入力カード */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-yume p-4 mb-4 border border-white/80">
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="やることを入力してね…"
              maxLength={80}
              className={`
                flex-1 bg-yume-pink-light/60 rounded-2xl px-4 py-3
                font-rounded text-sm text-pink-600 placeholder-pink-300
                outline-none border-2 border-transparent
                focus:border-yume-pink focus:bg-white/80
                transition-all duration-200
                ${shake ? "animate-wiggle border-red-300" : ""}
              `}
            />
            <button
              onClick={addTodo}
              className="
                bg-gradient-to-br from-yume-pink to-yume-pink-deep
                hover:from-yume-pink-deep hover:to-pink-500
                active:scale-95
                text-white font-rounded font-bold text-lg
                w-12 h-12 rounded-2xl shadow-yume
                flex items-center justify-center
                transition-all duration-150
                flex-shrink-0
              "
              aria-label="タスクを追加"
            >
              ＋
            </button>
          </div>
        </div>

        {/* タスクリスト */}
        <div className="space-y-2">
          {todos.length === 0 && (
            <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 text-center border border-white/60">
              <div className="text-4xl mb-3">🌷</div>
              <p className="font-rounded text-pink-300 text-sm">
                タスクがないよ〜！
                <br />
                上から追加してみてね ✿
              </p>
            </div>
          )}

          {todos.map((todo) => (
            <div
              key={todo.id}
              className={`
                bg-white/70 backdrop-blur-sm rounded-2xl
                border border-white/80 shadow-yume
                px-4 py-3 flex items-center gap-3
                transition-all duration-200
                ${todo.removing ? "animate-fade-out scale-95 opacity-0" : "animate-pop-in"}
                ${todo.completed ? "opacity-70" : ""}
              `}
            >
              {/* チェックボックス */}
              <button
                onClick={() => toggleTodo(todo.id)}
                className={`
                  w-7 h-7 rounded-full border-2 flex-shrink-0
                  flex items-center justify-center
                  transition-all duration-200
                  ${todo.completed
                    ? "bg-gradient-to-br from-yume-pink to-yume-lavender border-transparent text-white shadow-sm"
                    : "border-pink-200 hover:border-yume-pink bg-white/60"
                  }
                `}
                aria-label={todo.completed ? "未完了に戻す" : "完了にする"}
              >
                {todo.completed && (
                  <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M2.5 7L5.5 10L11.5 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>

              {/* テキスト */}
              <span
                className={`
                  flex-1 font-rounded text-sm leading-snug
                  transition-all duration-200
                  ${todo.completed
                    ? "line-through text-pink-300"
                    : "text-pink-600"
                  }
                `}
              >
                {todo.text}
              </span>

              {/* 削除ボタン */}
              <button
                onClick={() => removeTodo(todo.id)}
                className="
                  w-7 h-7 rounded-full flex-shrink-0
                  flex items-center justify-center
                  text-pink-200 hover:text-pink-400
                  hover:bg-pink-50
                  transition-all duration-150
                  active:scale-90
                "
                aria-label="削除"
              >
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* フッター */}
        {todos.some((t) => t.completed) && (
          <div className="mt-4 text-center">
            <button
              onClick={() =>
                todos
                  .filter((t) => t.completed)
                  .forEach((t) => removeTodo(t.id))
              }
              className="
                text-xs font-rounded text-pink-300 hover:text-pink-400
                underline underline-offset-2
                transition-colors duration-150
              "
            >
              完了済みをまとめて削除 ✦
            </button>
          </div>
        )}

        <p className="text-center text-xs text-pink-200 font-rounded mt-6">
          made with ♡ yume-kawa todo
        </p>
      </div>
    </div>
  );
}
