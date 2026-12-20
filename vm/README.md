# CP/M-86 live

Serve the site over HTTP or HTTPS. The parent creates this frame only on boot.
All runtime files are in this directory. Reloading the page discards guest writes.

The 8088 runs CP/M-86 EXP with 256 KiB, VGA and one floppy drive.

## Included files

- James Friend's [PCE.js](https://github.com/jsdf/pce), based on Hampa Hug's PCE.
  The UMD bundle, WebAssembly and PC extension ROM are unmodified files from
  [pcejs-ibmpc 0.2.2](https://www.npmjs.com/package/pcejs-ibmpc/v/0.2.2).
  See COPYING for GPL v2.
- IBM XT and VGA ROMs from the [PCE.js system archive](https://jamesfriend.com.au/pce-js/dist/ibmpc-system.zip).
  These are separate from the emulator license. Redistribution rights have
  not been verified.
- The 320 KiB cpm86-exp-basic.img is based on cpm86-exp-320.img with
  MBASIC86.CMD from cpm86-320-dev.img. To fit Sheet and CLS and leave 8 KiB free
  for assembly, the demo omits DSKMAINT.CMD, MFORM.CMD, CONFIG.CMD,
  SETUP.CMD, DDT86.CMD, GENDEF.CMD, PRINT.CMD, ED.CMD, LSN.EDX, TOD.CMD
  and FUNCTION.CMD. HELP.CMD, HELP.HLP and DREDIX's HELP.EDX are retained.
  Edit the disk in logical track order with the cpm86-320 definition,
  then convert back to physical track order. The original disks and
  the accompanying LICENSE.md and LICENSE-bis.md come from
  [cpm86-kernel v4.3.7b](https://github.com/tsupplis/cpm86-kernel/releases/tag/v4.3.7b).
  CPM.SYS was updated from kernel/cpmexp.sys at
  [8d7bb65](https://github.com/tsupplis/cpm86-kernel/commit/8d7bb65cdb8340312e8893b30d2e34fec569bdc5)
  to restore the current drive after a failed drive selection.
  HELLO.A86 and HELLO.BAS are local examples.
- CLS.CMD comes from cpm86-bin.zip in
  [cpm86-hacking v2.9.1](https://github.com/tsupplis/cpm86-hacking/releases/tag/v2.9.1).
- SHEET.CMD, SHEDIT.OVR, SHSYLK.OVR, SHUTIL.OVR and BUDGET.SLK come from
  prod.zip in [cpm86-ports v2.6.1](https://github.com/tsupplis/cpm86-ports/releases/tag/v2.6.1).
  Keep all three overlays with the matching executable.

## Smoke test

Click Start CP/M-86. Check for 256 KB, one floppy drive and the A> prompt.
On a touchscreen without a hardware keyboard, tap the running console to open
the system keyboard. Type DIX, press Backspace, type R and press Return. Check
that DIR runs once. Dismiss the keyboard and tap the console to resume typing.
On desktop, type D immediately after boot. Click outside the console, click
back inside it, then type IR and press Enter. Check that DIR lists the files
without restarting the guest. Repeat after switching tabs while BASIC is
running, using LIST to check the loaded program is still there.
Run DIR, C: and DIR. Expect C:? and identical directory listings on A.
Run CLS and check that the boot messages clear and the prompt returns.
Open DREDIX HELLO.A86, check the greeting and press Alt-X to quit.
Run ASM86 HELLO, GENCMD HELLO and HELLO. Expect zero assembler errors,
Hello, world! and a return to A>. Run MBASIC86 HELLO and check for the same
greeting and Ok. LIST shows the source and SYSTEM returns to CP/M.
Run SHEET BUDGET.SLK, change B2 to 40 and check that B5 drops from 80 to 75.
Use /QUIT! to discard the edit and return to CP/M.
