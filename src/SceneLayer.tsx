export default function SceneLayer() {
  return <div className="scene-layer" aria-hidden="true">
    <div className="palm-3d palm-left"><i className="palm-trunk"/><div className="palm-crown">{Array.from({length:9},(_,i)=><i key={i}/>)}</div></div>
    <div className="palm-3d palm-right"><i className="palm-trunk"/><div className="palm-crown">{Array.from({length:9},(_,i)=><i key={i}/>)}</div></div>
    <div className="neon-orbit orbit-one"/><div className="neon-orbit orbit-two"/>
  </div>
}
