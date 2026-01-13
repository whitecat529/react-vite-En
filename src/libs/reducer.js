import {
  open_book,
  add_book,
  delete_book,
  back_page,
  show_page,
  up_singleText,
  down_singleText
} from './actions/bookHandler'

import {
  play_pause_sentence,
  time_update,
  change_progress,
  set_loop_play,
  change_chapter
} from './actions/audioHandler'

import load_books from './actions/load_books'

export default async function reducer(ctx,action){
  const actions = {
    load_books,
    add_book,
    open_book,
    back_page,
    play_pause_sentence,
    delete_book,
    time_update,
    show_page,
    change_progress,
    change_chapter,
    set_loop_play,
    up_singleText,
    down_singleText
  }
  const handler = actions[action.type]
  if(handler) await handler(ctx, action.payload)

}
