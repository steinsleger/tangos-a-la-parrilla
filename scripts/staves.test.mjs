import assert from 'node:assert/strict'
import { test } from 'node:test'
import { keepLowerStaff } from './staves.mjs'

const note = (step, staff) => `<note><pitch><step>${step}</step></pitch><staff>${staff}</staff></note>`

test('keeps the music of the lower staff and the section label that hangs from the upper one', () => {
  const xml = [
    "<attributes><staves>2</staves><clef number='1'><sign>G</sign></clef><clef number='2'><sign>F</sign></clef>",
    "<staff-details number='1'><staff-size>75</staff-size></staff-details></attributes>",
    '<direction><rehearsal>A</rehearsal><staff>1</staff></direction>',
    note('D', 1),
    note('E', 1),
    '<backup><duration>2</duration></backup>',
    '<harmony><root>D</root><staff>2</staff></harmony>',
    note('F', 2),
    note('G', 2),
  ].join('')

  assert.equal(
    keepLowerStaff(xml),
    '<attributes><clef><sign>F</sign></clef></attributes>' +
      '<direction><rehearsal>A</rehearsal></direction>' +
      '<harmony><root>D</root></harmony>' +
      '<note><pitch><step>F</step></pitch></note><note><pitch><step>G</step></pitch></note>',
  )
})

test('keeps what sits between a hidden staff and its missing lines', () => {
  const xml =
    "<attributes><staff-details number='1' print-object='no'/></attributes><barline/>" +
    "<attributes><staff-details number='1'><staff-lines>0</staff-lines></staff-details></attributes>"

  assert.equal(keepLowerStaff(xml), '<attributes></attributes><barline/><attributes></attributes>')
})
