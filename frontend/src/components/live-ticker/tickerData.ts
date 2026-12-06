
import { forecasts } from '../../data/forecasts'
import { createTickerActivity } from './tickerUtils'

export const tickerData = createTickerActivity(forecasts)
