
import '../index.css';

export default function SnowFall() {
    const snowFlakes= Array.from({length:30});
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {snowFlakes.map((_,index)=>(
            <span
            key={index}
            className="snowflake"
            style={{
                left:`${Math.random()*100}vw`,
                animationDuration: `${5+Math.random()*5}s`,
                animationDelay: `${Math.random()*5}s`,
            }}>
                ❄
            </span>
        ))}
    </div>

  );
}
