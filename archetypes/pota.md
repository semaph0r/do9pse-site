---
# Schema: POTA activation
#   title        human label, e.g. "POTA @ DA-0088 Laacher See"
#   date         activation date (YYYY-MM-DD)
#   park_ref     POTA reference, e.g. "DA-0088"
#   park_name    full park name
#   location     region / state
#   bands        list, e.g. ["40m", "20m"]
#   modes        list, e.g. ["SSB", "FT8"]
#   qso_count    integer
#   qualified    true if >= 10 QSOs
#   operators    callsigns if club/portable op
#   rig          equipment slug (FK → content/equipment/<slug>.md)
#   antenna      equipment slug
#   logbook_url  URL to POTA logbook export
#   tags         list
title:       "{{ replace .Name "-" " " | title }}"
date:        {{ .Date }}
draft:       true
park_ref:    ""
park_name:   ""
location:    ""
bands:       []
modes:       []
qso_count:   0
qualified:   false
operators:   []
rig:         ""
antenna:     ""
logbook_url: ""
tags:        []
---
