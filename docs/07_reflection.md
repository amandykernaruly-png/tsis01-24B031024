# Reflection (400-600 words)

## From first prompt to launch

I started with one prompt: my personal information, the Submission Guide, the lecture slides and the template. The first answer was a working three-file site with a Kazakh, Russian and English switch. It still had placeholders for my name and email, and my plans repeated my first wording, which made teaching the main goal. Over the next messages I added my Unreal Engine game and the Ren'Py translator, split the name by language, and asked for requirements, tests, README, AGENTS and LICENSES files. The launch itself was harder than the code. The Student ID in my repository name was wrong, two digits were swapped compared with my domain, so I renamed the repository. InfinityFree first showed a 403 error because my files were inside a `src` folder in `htdocs`. Git also failed twice before the first push worked. Near the end I corrected my plans: my ideal is to be an application developer for Windows and, if possible, for all computer platforms.

## What I verified

I ran 13 automated checks in Chromium on the local files: language switching, the saved language after reload, no horizontal scrolling at 375 px, working anchor links, no `http://` assets, no console errors, no phone-like numbers, and the Education and Projects sections in all three languages. A final review of the code found three more problems that the tests had missed: placeholder text that a visitor without JavaScript would see, a dark-theme language button with contrast 1.98 : 1 instead of at least 4.5 : 1, and an English title on a decorative picture. I fixed them and measured the new contrast, 8.8 : 1. I also learned that a passing test only proves what it tests. Test T-06 passed while the email was still a placeholder, so I replaced it and ran the test again.

## Remaining limitations

I checked the hosted site myself on a computer (T-14), the Kazakh view on a computer and on a phone (T-16, T-17), and a friend tested it on his or her own iPhone 14 Pro (T-15); neither of us found defects or errors. The friend's test was short and covered one device, so more testers would be better. Automated tests ran only in Chromium on local files, not in other browsers. I have only the mandatory courses, so the subjects section has no electives. My SFM animations have no public link. The Kazakh and English texts were written with AI help, so a native reader should still check them.

## Next improvement

First, ask more people to test the site on other devices and browsers. Then add a safe link or a short video for the game and the animations, run the tests in Firefox and Safari, and add elective courses when I finish them.
