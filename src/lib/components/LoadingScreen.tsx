import { useRive, Layout, Fit, Alignment } from '@rive-app/react-canvas'
import loadingAnim from '../../assets/runtime.riv?url'

export default function LoadingScreen() {
  const { RiveComponent } = useRive({
    src: loadingAnim,
    autoplay: true,
    layout: new Layout({
      fit: Fit.FitHeight,
      alignment: Alignment.Center,
    }),
  })

  return (
    <div className="fixed inset-0 bg-[#313131] overflow-hidden">
      <RiveComponent style={{ 
        width: '100vw',
        height: '100vh',
        objectFit: 'contain',
        objectPosition: 'center',
        display: 'block'
      }} />
    </div>
  )
}
