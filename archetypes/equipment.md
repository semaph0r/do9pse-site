---
# Schema: equipment inventory item
#   title         human-facing label, e.g. "Icom IC-705"
#   slug          unique ID — foreign key referenced by POTA/SOTA/COTA
#                 front matter (rig / antenna). Lowercase, hyphen-separated.
#                 NEVER change an existing slug without updating every
#                 activation that references it.
#   category      transceiver | antenna | feed-line | power | keyer |
#                 microphone | sdr | accessory | software
#   manufacturer  string
#   model         string
#   acquired      YYYY (optional)
#   retired       YYYY — blank if still in service
#   bands         list
#   modes         list
#   power_w       integer watts (transceivers)
#   portable      true if suitable for POTA/SOTA field use
#   review_score  1..5 (optional)
#   image         path under /static or a URL (optional)
#   manual_url    URL (optional)
#   purchase_url  URL (optional)
#   tags          list
#   summary       one-paragraph description
title:        "{{ replace .Name "-" " " | title }}"
slug:         "{{ .Name }}"
date:         {{ .Date }}
draft:        true
category:     ""
manufacturer: ""
model:        ""
acquired:     ""
retired:      ""
bands:        []
modes:        []
power_w:      0
portable:     false
review_score: 0
image:        ""
manual_url:   ""
purchase_url: ""
tags:         []
summary:      ""
---
