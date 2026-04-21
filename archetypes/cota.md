---
# Schema: COTA (Castles on the Air) activation
#   title          human label, e.g. "COTA @ DE-00042 Burg Eltz"
#   date           activation date (YYYY-MM-DD)
#   castle_ref     COTA / WWFF reference
#   castle_name    full castle / fortification name
#   location       region
#   castle_type    castle | ruin | palace | fortress | tower
#   build_century  e.g. "12th" (optional)
#   bands          list
#   modes          list
#   qso_count      integer
#   qualified      true if >= 10 QSOs
#   operators      callsigns (optional)
#   rig            equipment slug (FK)
#   antenna        equipment slug (FK)
#   gpx_track      path under /static
#   logbook_url    URL
#   website_url    castle's site or Wikipedia
#   tags           list
title:         "{{ replace .Name "-" " " | title }}"
date:          {{ .Date }}
draft:         true
castle_ref:    ""
castle_name:   ""
location:      ""
castle_type:   ""
build_century: ""
bands:         []
modes:         []
qso_count:     0
qualified:     false
operators:     []
rig:           ""
antenna:       ""
gpx_track:     ""
logbook_url:   ""
website_url:   ""
tags:          []
---
