import Link from "next/link"

type Props = {
  params: { year: string }
}

export default function YearPage({ params }: Props) {
  const yearNum = Number(params.year)
  const isValid = Number.isInteger(yearNum) && yearNum >= 1950 && yearNum <= 2100

  if (!isValid) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="mb-2 text-2xl font-bold">無効な年度です</h1>
        <p className="text-muted-foreground">
          指定された年度は存在しません。<Link href="/" className="underline">最新ページ</Link>に戻ってください。
        </p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-2 text-3xl font-extrabold">{yearNum}年</h1>
      <p className="text-muted-foreground">
        {yearNum}年のページです。今後、この年度のランキングやデータを表示できます。
      </p>
      <div className="mt-6">
        <Link href="/" className="text-primary underline">最新ページへ戻る</Link>
      </div>
    </main>
  )
}

