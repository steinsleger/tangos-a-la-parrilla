export const keepLowerStaff = (xml) =>
  xml
    .replace(/\s*<note[ >](?:(?!<\/note>).)*<staff>1<\/staff>.*?<\/note>/gs, '')
    .replace(/\s*<backup>.*?<\/backup>/gs, '')
    .replace(/\s*<staff-details[^>]*\/>|\s*<staff-details.*?<\/staff-details>/gs, '')
    .replace(/\s*<clef number='1'>.*?<\/clef>/s, '')
    .replace("<clef number='2'>", '<clef>')
    .replace(/\s*<staves>2<\/staves>/, '')
    .replace(/\s*<staff>\d<\/staff>/g, '')
