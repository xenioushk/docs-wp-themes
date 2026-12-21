$(function () {
  // Update the log text
  function updatesLogTag(string) {
    let Obj = {
      "Added:": "<b>🚀 Added:</b>",
      "Updated:": "<b>🔥 Updated:</b>",
      "Fixed:": "<b>✅ Fixed:</b>",
      "Removed:": "<b>❌ Removed:</b>",
    }

    return string.replace(/Added:|Updated:|Fixed:|Removed:/gi, function (matched) {
      return Obj[matched]
    })
  }

  // Generate Dynamic Log File.
  function generateDynamicLog(data) {
    const $dynamic_log = $("#dynamic_log")
    const commonLogText = "<b>🔥 Updated:</b> Plugin compatibility with the latest WordPress, translation file & documentation."
    if ($dynamic_log.length) {
      data.forEach((element) => {
        var outputHtml = "<div>"

        outputHtml += `<p class="log_date">` + element[0] + `</p>`

        if (element[1].length > 0) {
          // console.log(element[1])

          outputHtml += `<ul class="square-list">`

          element[1].forEach((log) => {
            outputHtml += `<li>` + updatesLogTag(log) + `</li>`
          })

          outputHtml += `<li>` + commonLogText + `</li>`
          outputHtml += `</ul>`
        }

        outputHtml += "</div>"

        $dynamic_log.before(outputHtml)
      })
    } else {
      alert("#dynamic_log is missing. Example: srcare doc")
    }
  }

  // Update Version and Last Update Info

  function updateMetaInfo(metaData) {
    const $lastUpdate = $(".update"),
      $ver = $(".ver")

    if ($lastUpdate.length) {
      $ver.html("").html(metaData[0])
      $lastUpdate.html("").html(metaData[1])
    } else {
      alert(".update is missing. Example: srcare doc")
    }
  }

  // Change only the version and date
  var metaData = ["1.2.0", "20/12/2026"]
  updateMetaInfo(metaData)

  // Just add a new row.
  var changeLogData = [
    // Add a new row below this comment.
    ["2026, December 20 - v 1.2.0", ["Fixed: Gutenberg petition blocks are now selectable in the editor.", "Updated: Gutenberg block previews use the standard block wrapper for reliable selection.", "Added: Responsive, theme-neutral frontend layout defaults for Gutenberg petition listing and external form blocks.", "Added: Petition List block controls for card grid or image-and-content layout, item limit, order, sort field, multiple categories, and items per row.", "Updated: Image and content layout shows one petition per row and disables the items-per-row control.", "Updated: Petition List editor preview with a compact bounded layout.", "Fixed: Petition sign form field layout after replacing Bootstrap grid classes with plugin-owned responsive classes.", "Fixed: Counter heading and additional text now render allowed inline HTML instead of showing encoded tags.", "Updated: Petition listing, petition section, and signature form layouts to use plugin-owned responsive grid classes instead of Bootstrap row and column markup.", "Updated: Compatibility mode template lookup priorities for Auto, Standalone, and Appeal Legacy.", "Updated: Appeal Legacy mode now checks legacy template paths before regular theme overrides.", "Updated: README with compatibility mode details and completion marks for implemented blocks and modes.", "Fixed: SQL injection risks in petition signature queries and report sorting.", "Fixed: Stored XSS in signature reports and public signature output.", "Updated: Access checks for petition reports and CSV formula protection.", "Fixed: CSV download no longer emits deprecated fputcsv escape warnings.", "Fixed: Petition messages now appear in CSV exports.", "Added: Live Gutenberg block previews in the editor.", "Added: Wide and full alignment with margin and padding controls for Gutenberg blocks.", "Fixed: Petition block selector now loads all petitions and offers retry after API errors.", "Added: A dedicated Petitions Manager category in the Gutenberg inserter.", "Refactored: Gutenberg block sources into separate per-block folders.", "Added: Native text color and font size controls to the Petition Section, Petitions List, and Petition External Form blocks.", "Added: Independent heading and subheading color and font size controls for the Introduction section.", "Removed: Gutenberg block-level color and font size controls; petition section styling remains in the plugin options panel.", "Updated: Petition signature reporting with lightweight server-side pagination, sorting, date filters, bulk deletion, and native date inputs.", "Removed: DataTables, Tipsy, and report-only jQuery UI assets from the plugin.", "Fixed: Signature report deletion now checks affected rows and surfaces AJAX deletion errors.", "Updated: Compact responsive Petition Report filters with the Filter by dates label.", "Added: Petition Overview dashboard widget with created, completed, ongoing, and verified signatures today metrics.", "Removed: jQuery vTicker and easing dependencies with a native signature list animation.", "Removed: Owl Carousel in the Petition Submitted To section with a lightweight native horizontal ticker and responsive card layout.", "Updated: Petition result ticker viewport to show multiple recent signatures while cycling through the list."]],
    ["2026, March 01 - v 1.1.9", ["Updated: Plugin minor issues.", "Updated: Plugin translation file."]],
    ["2025, March 20 - v 1.1.8", ["Updated: Plugin constants.", "Updated: Plugin translation file."]],
    ["2025, March 18 - v 1.1.7", ["Updated: bwl-plugin-api(1.0.2) composer package.", "Updated: Custom post type APIs and taxonomies.", "Updated: Custom post type taxonomy filter.", "Updated: Plugin Constants & shortcode methods."]],
    ["2025, March 16 - v 1.1.6", ["Fixed: plugin meta info options panel URL. ", "Updated: composer.json file.", "Updated: plugin activation and deactivation function.", "Updated: plugin shortcode api.", "Removed: empty description tag from the wpbakery elements.", "Updated: Plugin missing translation texts."]],
    ["2025, March 10 - v 1.1.5", ["Fixed: WPBakery petition title display issue.", "Added: Display all latest signs and add scrollbars on hover.", "Updated: Plugin meta info class.", "Updated: Petition shortcode blocks code.", "Fixed: Language file loading issue.", "Fixed: Plugin custom post type column display issue.", "Updated: Plugin report page.", "Fixed: Petition sign verification link."]],
    ["2024, August 17 - v 1.1.4", ["Added: Users sign verification option.", "Added: Manual sign insert option.", "Added: Customizable email template option.", "Added: Email default text filter option.", "Updated: Plugin optins panel."]],
    ["2023, June 27 - v 1.1.3", ["Updated: Plugin code."]],
    ["2023, January 11 - v 1.1.2", ["Updated: Plugin optins panel."]],
    ["2022, July 11 - v 1.1.1", ["Fixed: Plugin minor bugs."]],
    ["2022, January 07 - v 1.1.0", ["Updated: Plugin code."]],
    ["2021, March 19 - v 1.0.9", ["Updated: Plugin optins panel."]],
    ["2020, June 21 - v 1.0.8", ["Added: Users sign verification option.", "Added: Manual sign insert option.", "Added: Customizable email template option.", "Added: Email default text filter option.", "Updated: Plugin optins panel."]],
    ["2020, January 20 - v 1.0.7", ["Added: Petition form fields customization option.", "Updated: Plugin optins panel."]],
    ["2026, December 20 - v 1.2.0", ["Replaced: CounterUp and Waypoints with a native JavaScript counter animation.", "Updated: Petition signature counters animate when they enter view and respect reduced-motion preferences."]],
    ["2026, December 21 - v 1.2.0", ["Updated: Frontend styles and scripts load only on petition pages and content containing Petitions Manager shortcodes or blocks.", "Updated: jQuery Validate loads only when the external petition form is present.", "Updated: Admin assets load only on the dashboard, petition editor, and Petitions Manager settings and report screens.", "Fixed: Bootstrap Social stylesheet URL."]],
    ["2026, December 21 - v 1.2.0", ["Fixed: External petition submissions now use the public AJAX endpoint and return an on-page result instead of redirecting to wp-admin.", "Updated: Logged-in visitors can submit through the same public form as guests.", "Removed: Automatic WordPress account creation and emailed passwords from public petition submissions.", "Added: Submission receipt for the submitter and review notification for the site admin.", "Added: Email notification with a public petition link after the admin publishes an externally submitted petition."]],
    ["2026, December 21 - v 1.2.0", ["Added: Server-side required field, email, length, math challenge, and consent validation for external petition submissions.", "Added: Hidden honeypot and per-IP submission rate limit for the external petition form.", "Updated: External form consent links to the site's Privacy Policy when configured.", "Removed: Unused public email-existence check that disclosed whether an email address had a WordPress account."]],
    ["2026, December 21 - v 1.2.0", ["Updated: External petition math challenges now use one-time answers stored server-side and expire after 15 minutes.", "Updated: Public external form submissions also work without JavaScript."]],
    ["2026, December 21 - v 1.2.0", ["Added: Optional petition category selection below the details field in the external submission form.", "Updated: External petition submissions now assign the selected valid category to the pending petition."]],
    ["2026, December 21 - v 1.2.0", ["Updated: External petition submission form now has two steps for petition details and submitter details.", "Added: Step progress, Continue and Back controls, and step-specific validation while preserving the no-JavaScript fallback."]],
    ["2026, December 21 - v 1.2.0", ["Updated: Continue, Back, and Submit buttons now share consistent sizing.", "Updated: After a successful submission, the form clears, returns to step one, and displays a thank-you message with a fresh one-time challenge."]],
    ["2026, December 21 - v 1.2.0", ["Updated: External petition form fields, groups, and buttons now use plugin-owned responsive classes instead of Bootstrap classes."]],
    ["2026, December 21 - v 1.2.0", ["Updated: Petition External Form block now uses a compact editor placeholder instead of rendering the complete form in the editor.", "Added: Title and subtitle controls for the Petition External Form block, retaining the current form text as defaults."]],
    ["2026, December 21 - v 1.2.0", ["Updated: The Petitions Manager admin list now shows newly created petitions first by descending post ID."]],
  ]
  generateDynamicLog(changeLogData)
})
