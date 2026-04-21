---
# Schema: blog post
#   title       string   required
#   date        ISO-8601 required (YYYY-MM-DD)
#   draft       boolean  true until published
#   summary     string   shown on list view and social previews
#   tags        []string optional
#   categories  []string optional (first value shown as badge)
#   cover_image string   optional path under /static or a URL
title: "{{ replace .Name "-" " " | title }}"
date: {{ .Date }}
draft: true
summary: ""
tags: []
categories: []
cover_image: ""
---
