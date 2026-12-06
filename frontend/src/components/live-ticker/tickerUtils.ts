
export type TickerActivity = {
  id: string
  name: string
  action: string
  side: 'YES' | 'NO'
  question: string
}

export const getTickerName = (index: number, side: 'YES' | 'NO') => {
  const yesNames = [
    'A forecaster',
    'A community member',
    'A researcher',
    'A new member',
  ]

  const noNames = [
    'A community member',
    'A forecaster',
    'A creator',
    'A researcher',
  ]

  return side === 'YES'
    ? yesNames[index % yesNames.length]
    : noNames[index % noNames.length]
}

export const createTickerActivity = (
  forecasts: {
    id: string | number
    question: string
  }[],
): TickerActivity[] => {
  return forecasts.slice(0, 8).flatMap((item, index) => {
    const yesActivity: TickerActivity = {
      id: `${item.id}-yes`,
      name: getTickerName(index, 'YES'),
      action: 'joined',
      side: 'YES',
      question: item.question,
    }

    const noActivity: TickerActivity = {
      id: `${item.id}-no`,
      name: getTickerName(index, 'NO'),
      action: 'joined',
      side: 'NO',
      question: item.question,
    }

    return [yesActivity, noActivity]
  })
}
