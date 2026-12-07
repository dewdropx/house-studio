import {renderLessons, renderTeachers, renderPackages, renderCalculator} from './JS/render/sections.js'
import {setupMenu} from './JS/ui/menu.js'
import {setupForms} from './JS/ui/forms.js'
import {setupBackToTop} from './JS/ui/backToTop.js'
import {setupSearch} from './JS/ui/search.js'

renderLessons()
renderTeachers()
renderPackages()
renderCalculator()
setupMenu()
setupForms()
setupBackToTop()
setupSearch()