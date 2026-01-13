export default function ScrollLoop(items) {
  const arr = [...items,...items]
  return (
    <div className="overflow-hidden whitespace-nowrap bg-gradient-to-r from-[#8243d1] to-[#22c55e] text-white p-3 rounded-xl">
      {/* 内容包裹容器（重复两次实现无缝循环） */}
      <div className="inline-block animate-scrollX">
        {arr.map((text, i) => (
          <span key={i} className="mx-6 text-lg font-semibold">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
