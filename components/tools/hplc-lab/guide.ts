import type { State } from './machine'
export const parts: Record<string, string> = {
  home: 'Full instrument',
  solvents: 'Solvent tray',
  pump: 'Binary pump',
  sampler: 'Autosampler',
  column: 'Column oven',
  detector: 'UV / PDA detector',
  waste: 'Waste bottle',
}
export const controls: Record<string, string[]> = {
  home: ['power', 'pump', 'lamp', 'inject', 'abort'],
  solvents: ['lineA', 'lineB', 'refill'],
  pump: ['valve', 'prime', 'pump'],
  sampler: ['door', 'load', 'wash', 'inject', 'abort'],
  column: ['oven', 'column', 'inlet', 'outlet', 'equilibrate', 'flush'],
  detector: ['lamp'],
  waste: ['empty'],
}
export const faults: Record<string, string[]> = {
  air: ['Air in pump', 'Check solvent levels, purge to waste and reprime. Check pressure ripple again.'],
  leak: ['Leaking fitting', 'Stop flow. Wait for zero pressure, reseat the fitting and prime again.'],
  blockage: [
    'Restricted flow path',
    'Check pressure against normal. Stop flow and depressurize before replacing the restricted guard.',
  ],
  pump: [
    'Check valve failure',
    'If ripple persists, stop and depressurize, service the check valve and prime again.',
  ],
  lamp: ['Weak lamp', 'Turn off the lamp, service it, warm up and repeat a standard.'],
  carryover: ['Carryover', 'Wash the needle and verify by injecting a fresh blank.'],
  worn: [
    'Worn column',
    'Stop flow, depressurize, then open the oven to replace the column. Equilibrate and repeat the standard.',
  ],
  drift: ['Baseline drift', 'Check temperature and allow the system to stabilize before reinjection.'],
}
export const modes = ['Beginner', 'Intermediate', 'Professional', 'Free lab', 'Troubleshooting', 'Exam']
export function guide(s: State, hinglish=false): Record<string, [string, string, string]> {
  const steps: Record<string,[string,string,string]> = {
    power: [
      s.power ? 'Power off' : 'Power on',
      s.power
        ? 'Stop flow and switch off the lamp before shutdown.'
        : 'Switch on the HPLC to initialize its modules. Machine ka power button dabayein.',
      'home',
    ],
    lineA: [
      s.lineA ? 'Disconnect A' : 'Connect A',
      'Check the aqueous inlet filter is submerged in water.',
      'solvents',
    ],
    lineB: [
      s.lineB ? 'Disconnect B' : 'Connect B',
      'Check the organic solvent inlet. Reprime after changing bottles.',
      'solvents',
    ],
    inlet: [
      s.inlet ? 'Release inlet' : 'Secure inlet',
      'Click the left blue fitting. Pump se aane wali line inlet par jodein.',
      'column',
    ],
    outlet: [
      s.outlet ? 'Release outlet' : 'Secure outlet',
      'Click the right blue fitting to connect the outlet to the detector.',
      'column',
    ],
    connect: [
      'Connect & degas',
      'Connect A (water) and B (organic). Lines mein air bubbles nahi hone chahiye.',
      'solvents',
    ],
    valve: [
      s.purge ? 'Close purge valve' : 'Open purge valve',
      s.purge
        ? 'Return flow to the analytical path. Ab valve band karein.'
        : 'Divert solvent to waste before priming. Purge path kholein.',
      'pump',
    ],
    prime: [
      'Prime lines',
      'Flush the inlet lines to displace air. Solvent ko waste mein jaane dein.',
      'pump',
    ],
    oven: [
      s.oven ? 'Close oven' : 'Open oven',
      s.oven
        ? 'Close the oven for stable temperature.'
        : 'Open the compartment to inspect the column fittings.',
      'column',
    ],
    mount: [
      'Seat column',
      `Place the ${s.method.phase} column in its cradle. Check flow direction before attaching lines.`,
      'column',
    ],
    column: [
      s.column ? 'Remove column' : 'Seat column',
      `Connect the ${s.method.phase} inlet and outlet at zero pressure. Flow arrow check karein.`,
      'column',
    ],
    pump: [
      s.pumping ? 'Stop pump' : 'Start pump',
      s.pumping
        ? 'Wait for the pressure to fall before service.'
        : `Start at ${s.method.flow} mL/min. Pressure ko monitor karein.`,
      'pump',
    ],
    lamp: [
      s.lamp ? 'Lamp off' : 'Switch on lamp',
      s.lamp
        ? 'Switch off the detector lamp after acquisition.'
        : 'Allow the detector to warm up for a stable UV baseline.',
      'detector',
    ],
    door: [
      s.door ? 'Close sampler' : 'Open sampler',
      s.door
        ? 'Close the door before the needle moves.'
        : 'Open the autosampler to access the vial rack.',
      'sampler',
    ],
    load: [
      'Place vials',
      'Drag the prepared vial from the tray to a numbered slot, or tap the vial and then the slot.',
      'sampler',
    ],
    equilibrate: [
      'Equilibrate',
      'Advance simulation time until flow, temperature and detector stabilize.',
      'column',
    ],
    inject: ['Start sequence', 'Inject the loaded vial queue. Neeche live peaks dekhein.', 'sampler'],
    abort: ['Abort run', 'The partial trace is retained, but excluded from calibration.', 'sampler'],
    flush: [
      'Rinse column',
      'Advance three hold-up volumes at 80% B in this buffer-free training method.',
      'column',
    ],
    wash: ['Needle wash', 'Rinse the needle and check for carryover with a blank.', 'sampler'],
    empty: ['Empty waste', 'Check waste capacity before running a sequence.', 'waste'],
    refill: ['Refill bottles', 'Replenish the reservoirs and check the inlet lines.', 'solvents'],
  }
  if (!hinglish) {
    const instructions:Record<string,string>={
      power:s.power?'Stop the pump and lamp before shutdown.':'Press the power button on the lower pump module.',
      inlet:'Connect the pump line to the left blue IN fitting.',
      connect:'Connect both solvent lines. Check for bubbles.',
      valve:s.purge?'Close purge to restore the analytical path.':'Open purge to direct solvent to waste.',
      prime:'Prime both lines to displace trapped air into waste.',
      column:'Check the flow direction. Release both fittings at zero pressure before removing the column.',
      pump:s.pumping?'Wait for the pressure to fall before service.':`Start at ${s.method.flow} mL/min. Monitor the pressure.`,
      inject:'Start the prepared sequence and watch the chromatogram below.'
    }
    for(const [id,text] of Object.entries(instructions))steps[id][1]=text
  }
  return steps
}