import Chem from '../ui/Chem'

/** Текст с выделением **жирным**. Строится из React-узлов, без вставки HTML */
export default function RichText({ text }: { text: string }) {
  const parts = text.split('**')
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-bold text-lab-text">
            <Chem text={part} />
          </strong>
        ) : (
          <span key={i}>
            <Chem text={part} />
          </span>
        ),
      )}
    </>
  )
}
