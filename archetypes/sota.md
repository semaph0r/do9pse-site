---
# Schema: SOTA activation
#   title        human label, e.g. "SOTA @ DM/RP-078 Hohe Acht"
#   date         activation date (YYYY-MM-DD)
#   summit_ref   SOTA reference, e.g. "DM/RP-078"
#   summit_name  full summit name
#   altitude_m   integer metres
#   points       SOTA points
#   bands        list
#   modes        list
#   qso_count    integer
#   qualified    true if >= 4 QSOs
#   s2s_count    summit-to-summit QSO count
#   rig          equipment slug (FK)
#   antenna      equipment slug (FK)
#   gpx_track    path under /static to GPX file
#   logbook_url  URL
#   tags         list
title:       "{{ replace .Name "-" " " | title }}"
date:        {{ .Date }}
draft:       true
summit_ref:  ""
summit_name: ""
altitude_m:  0
points:      0
bands:       []
modes:       []
qso_count:   0
qualified:   false
s2s_count:   0
rig:         ""
antenna:     ""
gpx_track:   ""
logbook_url: ""
tags:        []
---
