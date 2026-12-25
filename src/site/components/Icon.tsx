// Google Material Symbols (Apache-2.0). Only the icons imported here reach the bundle.
import account_balance from '@material-symbols/svg-400/rounded/account_balance.svg?raw'
import arrow_upward from '@material-symbols/svg-400/rounded/arrow_upward.svg?raw'
import arrow_outward from '@material-symbols/svg-400/rounded/arrow_outward.svg?raw'
import bolt from '@material-symbols/svg-400/rounded/bolt.svg?raw'
import check_circle from '@material-symbols/svg-400/rounded/check_circle.svg?raw'
import close from '@material-symbols/svg-400/rounded/close.svg?raw'
import code from '@material-symbols/svg-400/rounded/code.svg?raw'
import dark_mode from '@material-symbols/svg-400/rounded/dark_mode.svg?raw'
import directions_bus from '@material-symbols/svg-400/rounded/directions_bus.svg?raw'
import flag from '@material-symbols/svg-400/rounded/flag.svg?raw'
import health_and_safety from '@material-symbols/svg-400/rounded/health_and_safety.svg?raw'
import light_mode from '@material-symbols/svg-400/rounded/light_mode.svg?raw'
import location_on from '@material-symbols/svg-400/rounded/location_on.svg?raw'
import menu from '@material-symbols/svg-400/rounded/menu.svg?raw'
import play_circle from '@material-symbols/svg-400/rounded/play_circle.svg?raw'
import person from '@material-symbols/svg-400/rounded/person.svg?raw'
import psychology from '@material-symbols/svg-400/rounded/psychology.svg?raw'
import rule from '@material-symbols/svg-400/rounded/rule.svg?raw'
import school from '@material-symbols/svg-400/rounded/school.svg?raw'
import search from '@material-symbols/svg-400/rounded/search.svg?raw'
import send from '@material-symbols/svg-400/rounded/send.svg?raw'
import shield from '@material-symbols/svg-400/rounded/shield.svg?raw'
import shopping_bag from '@material-symbols/svg-400/rounded/shopping_bag.svg?raw'
import smart_toy from '@material-symbols/svg-400/rounded/smart_toy.svg?raw'
import task_alt from '@material-symbols/svg-400/rounded/task_alt.svg?raw'
import translate from '@material-symbols/svg-400/rounded/translate.svg?raw'
import trending_up from '@material-symbols/svg-400/rounded/trending_up.svg?raw'
import verified from '@material-symbols/svg-400/rounded/verified.svg?raw'
import work from '@material-symbols/svg-400/rounded/work.svg?raw'

const icons = {
  account_balance, arrow_outward, arrow_upward, bolt, check_circle, close, code, dark_mode, directions_bus, flag,
  health_and_safety, light_mode, location_on, menu, person, play_circle, psychology, rule, school, search, send, shield,
  shopping_bag, smart_toy, task_alt, translate, trending_up, verified, work,
}

export type IconName = keyof typeof icons

export function Icon({ name }: { name: IconName }) {
  // Static SVG shipped with the build, never user input.
  return <span className="icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons[name] }} />
}
