// Step kinds: say, ask (multiple choice), sort, name (term revealed), fill,
// guided (an open question walked through part by part, with hints), type (rebuild it alone; graded gently).
const TITLE='The Hellenistics from scratch';
const FIG={
atoms:`<svg class="fig" viewBox="0 0 320 150" aria-label="atoms falling through the void, one swerving"><rect x="0" y="0" width="320" height="150" rx="10" class="vd"/>
${[30,70,110,150,190,230,270].map((x,i)=>`<line x1="${x}" y1="12" x2="${x}" y2="${i===3?70:138}" class="tr"/><circle cx="${x}" cy="${i===3?70:120-((i*23)%60)}" r="7" class="at"/>`).join('')}
<path d="M150 70 Q160 100 176 132" class="sw"/><circle cx="176" cy="132" r="7" class="at hot"/><text x="182" y="100" class="lb">swerve</text><text x="10" y="146" class="lb">void</text></svg>`,
deathline:`<div class="tl"><div class="seg life">You exist<br><small>death is not here</small></div><div class="seg dead">Death is here<br><small>you are not</small></div></div><p class="cap">There is no moment when you and your death are both present.</p>`,
mirror:`<div class="tl"><div class="seg dead">Before birth<br><small>endless time · nothing to you</small></div><div class="seg life">Your life</div><div class="seg dead">After death<br><small>the mirror image</small></div></div>`,
desires:`<div class="tree3"><div><b>Natural and necessary</b><span>food, water, shelter, friendship, philosophy</span><small>easy to satisfy · satisfy them</small></div><div><b>Natural, not necessary</b><span>fancy food, sex, variety</span><small>fine if they come · don't chase</small></div><div><b>Empty</b><span>wealth, fame, power, immortality</span><small>no limit · drop them</small></div></div>`,
cure:`<div class="tree3 four"><div><b>God</b><span>is nothing to fear</span></div><div><b>Death</b><span>is nothing to feel</span></div><div><b>The good</b><span>is easy to get</span></div><div><b>The terrible</b><span>is easy to endure</span></div></div><p class="cap">The “four-part cure” (tetrapharmakos): Epicurean philosophy as medicine for the soul.</p>`,
scale:`<div class="ladder"><div><b>Plants</b><span>nourish themselves</span></div><div><b>Animals</b><span>+ perception, impulse</span></div><div><b>Humans</b><span>+ reason, but imperfect</span></div><div><b>?</b><span>perfectly rational, wise from the start</span><small>must exist: the cosmos, god</small></div></div>`,
upto:`<div class="two"><div class="in"><b>Up to us</b><span>opinion · impulse · desire · aversion</span><small>free, unhindered: our own doing</small></div><div class="out"><b>Not up to us</b><span>body · property · reputation · office</span><small>weak, slavish: not our own doing</small></div></div>`,
anger:`<div class="moves"><div><b>1 · First movement</b><span>a jolt: flush, start, shiver</span><small>involuntary · not yet anger</small></div><div><b>2 · Judgment</b><span>“I’ve been wronged; he should pay”</span><small>with assent · can be refused</small></div><div><b>3 · Out of control</b><span>revenge at any cost</span><small>reason overthrown</small></div></div>`,
commons:`<div class="nest"><div class="n3"><span><b>The great commonwealth</b>: gods and all humans, “measured by the course of the sun”</span><div class="n2"><span><b>The small commonwealth</b>: the city you happen to be born in (Athens, Carthage)</span></div></div></div>`,
skep:`<div class="flow"><span>opposing appearances and arguments</span><i>→</i><span>equal force <small>(isostheneia)</small></span><i>→</i><span>suspension of judgment <small>(epochē)</small></span><i>→</i><span>tranquility <small>(ataraxia)</small> follows</span></div>`
};

const L=[
{id:'atom',t:'What is everything made of?',src:'Lucretius I–II · Epicurus',goal:'By the end you can explain atoms and void, why the swerve is needed, and how Epicurean physics differs from Aristotle’s.',steps:[
{k:'say',t:`Start with a question Aristotle also asked: what is the world made of, and why does anything happen? Epicurus and his Roman follower Lucretius give a very different answer. And their reason for asking is <b>not</b> curiosity. It’s to <b>stop being afraid</b>.`},
{k:'ask',q:'Can something come from absolutely nothing: a tree pop into being with no seed, no soil, nothing?',o:[
['No. If it could, anything could come from anything, anywhere, any time',1,'That is Lucretius’ first principle: “nothing comes from nothing.” Otherwise humans could spring from the sea and trees bear any fruit.'],
['Yes, if a god makes it',0,'Lucretius’ point is the reverse: things need definite seeds, places and seasons. If gods made things from nothing, we would see things appear at random. We don’t.']]},
{k:'ask',q:'And when a thing is destroyed, does it vanish into absolutely nothing?',o:[
['No. It breaks down into its parts, which go on existing',1,'Second principle: “nothing is destroyed into nothing.” Otherwise, over endless time, everything would long since have run out.'],
['Yes, it’s gone completely',0,'If things vanished completely, endless past time would have used up all the stuff in the world. Things dissolve into their parts instead.']]},
{k:'say',t:`So there must be tiny parts that never come into being and never perish. Lucretius calls them seeds or first-bodies; we say <b>atoms</b> (“uncuttables”). And for them to move at all, there must be <b>empty space</b> for them to move into.`+FIG.atoms},
{k:'name',term:'Atoms and the void',def:'Everything is made of <b>atoms</b>, tiny indivisible bodies, too small to see, endless in number, of many shapes, moving through <b>void</b> (empty space). Nothing else exists in its own right; everything else, color, heat, even the soul, comes from how atoms are arranged.',plain:'atoms = “uncuttable bits”; void = “empty space they move in.”'},
{k:'ask',q:'Atoms fall straight down through the void, all at the same speed. What would happen if that were all they ever did?',o:[
['They would never collide, so nothing would ever form',1,'Right: parallel raindrops never meet. So Lucretius adds something.'],
['They would form the world anyway',0,'Picture parallel raindrops: they never touch. Without a deviation, there are no collisions, and so no compounds and no world.']]},
{k:'name',term:'The swerve (clinamen)',def:'At no fixed time or place, an atom <b>swerves</b> a tiny bit from its straight path. This starts collisions, and so the formation of worlds. It also breaks the chain of fate: without it, every motion would follow from earlier motions by fixed necessity.',plain:'swerve = “a tiny unpredictable sideways nudge.”'},
{k:'ask',q:'Why does Lucretius think the swerve matters for <b>human freedom</b>?',o:[
['Without it, every motion, including in our mind, would follow from earlier motions by necessity, “the decrees of fate,” and the will could not be free',1,'Yes. The swerve “breaks the bonds of fate” and lets the will be ours. A horse bursting from the starting gate shows motion starting from within.'],
['Because the gods decide what atoms do',0,'The gods play no role in Epicurean physics. The point is to escape necessity without bringing in gods.']]},
{k:'sort',q:'Aristotle or the Epicureans?',b:['Aristotle','Epicureans'],items:[
['Nature acts for an end: teeth grow sharp in front in order to tear',0,'Physics II.8: final causes.'],
['Things happen by atoms colliding. There is no purpose built into nature',1,'No final causes: eyes weren’t made for seeing; we use them because they are there (Lucretius IV).'],
['There is no void',0,'Aristotle denies void; things are continuous.'],
['There are endless worlds, coming into being and passing away',1,'Infinite atoms in infinite void form countless worlds.'],
['The world is eternal and ordered, with an unmoved mover as its final cause',0,'Metaphysics XII.'],
['The soul is made of atoms and scatters at death',1,'Lucretius III.'],
['The soul is the form of the body',0,'De Anima II.']]},
{k:'guided',q:'How does Epicurean physics support Epicurean ethics?',parts:[
{p:'What two fears does Epicurus think make people miserable?',h:'One is about the gods, one is about what happens to us.',m:'The fear of the gods (punishment, interference) and the fear of death (and what comes after).'},
{p:'How does atomism remove the fear of the gods?',h:'Who or what makes things happen, if everything is atoms?',m:'Everything, including thunder, plague and the formation of worlds, happens through atoms colliding, not through gods intervening. So there is no divine anger to fear.'},
{p:'How does atomism remove the fear of death?',h:'What is the soul made of, and what happens to it?',m:'The soul is made of atoms and scatters at death, so there is no one left to suffer anything after death.'},
{p:'And what does the swerve add?',h:'Think about fate.',m:'It breaks the chain of necessity, so our will is our own. We are not puppets of fate, and we can choose how to live.'}],
m:'For the Epicureans, physics is for the sake of ethics: studying nature removes the fears that ruin life. Since everything happens through atoms in the void, the gods don’t intervene, so there is no divine punishment to fear; since the soul is atomic and scatters at death, death is nothing to us; and the swerve breaks the chain of fate, leaving our will free. The goal is ataraxia, tranquility.'},
{k:'type',exam:1,q:'Rebuild it on your own: what are the basic features of Epicurean atomism, how does it contrast with Aristotle, and why does the swerve matter?',m:'Nothing comes from nothing and nothing is destroyed into nothing, so everything is made of indivisible, eternal atoms moving in void, in infinite number, forming countless worlds. Unlike Aristotle, there are no final causes, nature does not act for an end, there is void, the world is not eternal and unique, and the soul is atomic rather than the form of the body. Atoms fall straight down, so without a swerve they would never collide and nothing would form; the swerve also breaks the chain of fate and makes free will possible. This physics serves ethics: it removes the fear of the gods and of death.'}]},

{id:'gods',t:'Are the gods watching?',src:'Epicurus, Letter to Menoeceus · Lucretius',goal:'By the end you can explain what the Epicurean gods are like and why they don’t interfere.',steps:[
{k:'say',t:`Most Greeks believed the gods watch us, get angry, send storms and plagues, and reward or punish. Epicurus thought that belief was a major source of misery. But he did <b>not</b> say the gods don’t exist.`},
{k:'ask',q:'Why does Epicurus think the gods exist at all?',o:[
['Everyone has a clear, shared idea of them, and such universal ideas come from something real',1,'Yes: the gods are known by a clear “preconception” (prolēpsis) that all peoples share. They are “blessed and immortal.”'],
['Because the poets describe them',0,'Epicurus thinks the poets’ stories are mostly false. The evidence is the clear, common idea of a blessed, immortal being.']]},
{k:'ask',q:'If a god is perfectly blessed (perfectly happy and untroubled), would it get angry, worry about humans, or run the world?',o:[
['No. Anger, worry and running things are all disturbances, and a perfectly blessed being has none',1,'Right. Running the world would be exhausting, and anger is a disturbance. So the gods live in perfect tranquility, untroubled by us.'],
['Yes, to keep order',0,'Keeping order means effort, care and anger at wrongdoers, all of which disturb. A blessed being has no disturbance.']]},
{k:'name',term:'The Epicurean gods',def:'The gods are <b>blessed and immortal</b>, living in perfect tranquility (Lucretius places them in the spaces between worlds). They <b>did not create</b> the world and <b>do not run it</b>, and they feel no anger or gratitude toward humans.',plain:'Epicurean gods = “perfectly happy beings who leave us alone.”'},
{k:'ask',q:'Epicurus says: “The impious person is not the one who denies the gods of the many, but…”',o:[
['the one who attaches the opinions of the many to the gods',1,'Yes. Calling the gods angry and meddling insults them. Real piety is thinking of them as truly blessed.'],
['the one who refuses to sacrifice',0,'Epicurus cares about what you believe about the gods, not ritual. Attributing human anger to them is the impiety.']]},
{k:'guided',q:'What are the Epicureans’ views on the gods and their involvement in human affairs?',parts:[
{p:'Do the gods exist, and how do we know?',h:'A clear idea everyone shares.',m:'Yes: all people have a clear, common preconception of the gods as blessed and immortal beings.'},
{p:'What are they like?',h:'Two adjectives.',m:'Blessed (perfectly happy, untroubled) and immortal.'},
{p:'Do they get involved in the world? Why not?',h:'What would involvement do to their blessedness?',m:'No. They did not make the world and don’t run it, since care, effort and anger would disturb their perfect tranquility.'},
{p:'Why does this matter for how we live?',h:'Which fear does it remove?',m:'It removes the fear of the gods: there is no divine punishment to fear. And true piety is to think of the gods as blessed, not to attach the many’s opinions of angry gods to them.'}],
m:'The Epicureans hold that the gods exist, since all have a clear preconception of them as blessed and immortal. But because they are perfectly blessed, they are free of trouble: they don’t create or govern the world and feel no anger or favor toward humans, since that would disturb them. Natural events are explained by atoms, not divine intervention. This removes the fear of the gods, the first part of the four-part cure; the impious person is the one who attaches the many’s opinions to the gods.'},
{k:'say',t:FIG.cure},
{k:'type',exam:1,q:'Rebuild it on your own: the Epicurean gods, and why they matter for a happy life.',m:'The gods exist and are blessed and immortal, as our shared preconception shows; being perfectly blessed, they are untroubled and therefore uninvolved in human affairs: they don’t create or run the world, punish or reward. Events are explained by atoms in the void. So the fear of the gods is groundless, and true piety is to think of them as blessed rather than attributing the opinions of the many to them. This is the first part of the four-part cure, aimed at tranquility.'}]},

{id:'death',t:'Is death bad for you?',src:'Epicurus, Letter to Menoeceus · Lucretius III',goal:'By the end you can explain “death is nothing to us,” the symmetry argument, and why the soul is mortal.',steps:[
{k:'say',t:`Think of the deepest, dreamless sleep you’ve ever had. While it was happening, was it bad for you?`},
{k:'ask',q:'Was that dreamless sleep bad for you while it was happening?',o:[
['No. I wasn’t experiencing anything, so nothing was bad',1,'Right. Hold on to that: something can only be bad for you if you can <b>feel</b> it.'],
['Yes, I lost those hours',0,'Did it hurt? Did you miss them at the time? Epicurus’ starting point is that good and bad are things we feel.']]},
{k:'name',term:'All good and bad lie in sensation',def:'Epicurus: “all good and bad lie in sensation, and death is the <b>privation of sensation</b>.”',plain:'only what you can feel can be good or bad for you.'},
{k:'ask',q:'Now the timing. When you exist, is your death present? When your death is present, do you exist?',o:[
['No, and no: there is never a time when both are there',1,'That is the famous line: “when we exist, death is not present, and when death is present, we do not exist.” So death is nothing to us.'],
['Yes, at the moment of dying',0,'Dying (the process) is part of life and may hurt. But being dead is not something you are around for.']]},
{k:'say',t:FIG.deathline},
{k:'ask',q:'Lucretius adds: think about the endless time before you were born. Did it bother you?',o:[
['No. It was nothing to me',1,'Lucretius: that time is “a mirror” held up to the time after death. If one didn’t bother you, the other shouldn’t either. This is the <b>symmetry argument</b>.'],
['Yes, I missed out',0,'You weren’t there to miss anything. Lucretius says the time after death is the mirror image of that.']]},
{k:'say',t:FIG.mirror},
{k:'ask',q:'But what if the soul survives death and suffers? How does Lucretius rule that out?',o:[
['The soul is made of atoms, grows and ages with the body, is affected by wine and illness, and scatters at death, like water from a broken jar',1,'Yes: a long list of proofs in Book III that the soul is mortal. So there is no one left to suffer.'],
['The gods protect it',0,'No gods involved. Lucretius argues from physics: the soul is atomic and dissolves when the body does.']]},
{k:'ask',q:'So what is the only real harm connected with death?',o:[
['The fear of it, which hurts now, while we are alive',1,'Epicurus: what causes no pain when present causes only “empty” pain in anticipation. Remove the fear and you remove the harm.'],
['Being dead',0,'Being dead can’t be bad for you: you aren’t there. The only harm is the fear we feel now.']]},
{k:'sort',q:'Which argument is it?',b:['Epicurus’ timing argument','Lucretius’ symmetry argument','Lucretius on the soul’s mortality','Lucretius: hell is in this life'],items:[
['“When we exist, death is not present; when death is present, we do not exist.”',0,'Letter to Menoeceus.'],
['The time before our birth is a mirror of the time after our death.',1,'Lucretius III.'],
['The mind grows and ages with the body and is disturbed by wine and disease.',2,'Proof that the soul is mortal.'],
['Sisyphus forever pushing his rock is the politician forever seeking power.',3,'The myths of the underworld describe the miseries of this life.'],
['Water poured from a broken jar runs out; so the soul scatters when the body breaks.',2,'Proof of mortality.'],
['Tantalus fearing the rock overhead is the person in dread of the gods.',3,'Allegory of this life.']]},
{k:'guided',q:'Why can Epicureans say “death is nothing to us”?',parts:[
{p:'Where do good and bad lie, for Epicurus?',h:'Something you can feel.',m:'In sensation: only what we can feel can be good or bad for us.'},
{p:'What is death?',h:'In terms of sensation.',m:'The privation (absence) of sensation: the soul’s atoms scatter, so nothing is felt.'},
{p:'Why is death never present to us?',h:'The timing line.',m:'When we exist, death is not present; when death is present, we do not exist. There is no subject for it to be bad for.'},
{p:'What does Lucretius add?',h:'Before birth.',m:'The symmetry argument: the time before birth was nothing to us, and the time after death is its mirror image.'},
{p:'So what is the point, practically?',h:'What harm remains?',m:'The only harm is the fear of death, an empty pain now. Removing it makes a mortal life enjoyable, removing the longing for immortality.'}],
m:'Epicurus argues that all good and bad lie in sensation and death is the privation of sensation, so death cannot be bad for the one who dies: “when we exist, death is not present, and when death is present, we do not exist.” Lucretius supports this by proving the soul is atomic and mortal (it ages with the body and scatters like water from a broken jar) and adds the symmetry argument: the time before our birth was nothing to us, and the time after death is its mirror. So the only harm is the fear of death, an empty pain in anticipation; removing it makes mortal life enjoyable.'},
{k:'type',exam:1,q:'Rebuild it on your own: the Epicurean view of death.',m:'All good and bad lie in sensation, and death is the end of sensation, so death is nothing to us: when we are, death is not; when death is, we are not. Lucretius proves the soul is material and mortal and adds that the time after death mirrors the time before birth, which didn’t bother us. The only harm is the empty fear of death, which philosophy removes, leading to tranquility. Weak point: the deprivation objection, that death takes away future goods.'}]},

{id:'pleas',t:'What is the good life?',src:'Epicurus, Letter to Menoeceus · Principal Doctrines',goal:'By the end you can explain Epicurean pleasure, the three kinds of desire, and philosophy’s role in the good life.',steps:[
{k:'say',t:`Epicurus says <b>pleasure is the goal of life</b>. Before you picture parties, think about this.`},
{k:'ask',q:'When does a glass of plain water taste best?',o:[
['When you’re really thirsty, say after a long hike',1,'Right. The pleasure comes from <b>removing the pain</b> of thirst, not from the water being fancy. Epicurus: plain bread and water give “the highest pleasure” to someone who needs them.'],
['When it’s expensive bottled water',0,'Does price make it taste better when you’re parched? The pleasure comes from removing the need.']]},
{k:'ask',q:'After you’ve eaten enough, does a tenth slice of pizza make you happier?',o:[
['No. Once the hunger is gone, more doesn’t add pleasure, it may even hurt',1,'That is Epicurus’ “limit”: once pain is removed, pleasure can’t increase, only vary.'],
['Yes, more is always better',0,'The tenth slice usually makes you feel worse. Epicurus says the size of pleasure has a limit: the removal of pain.']]},
{k:'name',term:'Pleasure as the goal',def:'Pleasure is “the beginning and end of the blessed life.” But by pleasure Epicurus means “<b>the absence of pain in the body and of trouble in the soul</b>,” not “the pleasures of the profligate.” The <b>limit</b> of pleasure is the removal of all pain (PD 3).',plain:'pleasure = “no pain, no worry” (aponia and ataraxia).'},
{k:'ask',q:'A party tonight means a hangover tomorrow. Surgery hurts now but cures you. What does Epicurus say?',o:[
['Every pleasure is good, but not every pleasure is to be chosen; every pain is bad, but not every pain is to be avoided. We weigh them by their consequences',1,'Yes: a calculation of pleasures and pains, done by “sober reasoning.”'],
['Always choose the pleasure in front of you',0,'That is the opposite of his view. Pleasures that bring greater pains should be passed over.']]},
{k:'say',t:`So the trick is managing what you <b>want</b>. Epicurus sorts desires into three kinds:`+FIG.desires},
{k:'sort',q:'Which kind of desire?',b:['Natural and necessary','Natural, not necessary','Empty'],items:[
['water when thirsty',0,'Needed for life, easy to get.'],['friends',0,'Epicurus calls friendship the greatest thing wisdom provides.'],
['gourmet food',1,'Natural (it is food) but not needed.'],['sex',1,'Natural, not necessary.'],
['fame',2,'No natural limit: there is always more.'],['great wealth',2,'Empty: comes from false opinion.'],['to live forever',2,'Empty: and the death argument removes it.']]},
{k:'ask',q:'What does Epicurus call the greatest good, even more precious than philosophy?',o:[
['Prudence (practical wisdom): you can’t live pleasantly without living prudently, honorably and justly, and vice versa',1,'Yes. Virtue is the means to pleasure; prudence is how we weigh pleasures and pains.'],
['Wealth',0,'Wealth is an empty desire. The greatest good is prudence.']]},
{k:'guided',q:'What is the Epicurean conception of the good life, and philosophy’s role in it?',parts:[
{p:'What is the goal of life?',h:'One word, then what it means.',m:'Pleasure, meaning the absence of pain in the body (aponia) and of disturbance in the soul (ataraxia).'},
{p:'How do we choose among pleasures and pains?',h:'Hangover, surgery.',m:'By weighing consequences: some pleasures bring greater pains and some pains bring greater pleasures.'},
{p:'How should we handle desires?',h:'Three kinds.',m:'Satisfy natural and necessary desires, be relaxed about natural unnecessary ones, and drop empty ones like fame and wealth, which have no limit.'},
{p:'What role does virtue play?',h:'Prudence.',m:'Virtue, especially prudence, is the means to the pleasant life: you can’t live pleasantly without living prudently, honorably and justly.'},
{p:'What role does philosophy play?',h:'Medicine.',m:'Philosophy is medicine for the soul: it removes false beliefs and fears (of gods, of death) and teaches us to want what is easy to get: the four-part cure.'}],
m:'For Epicurus, pleasure is the goal of life, but pleasure means the absence of pain in the body and trouble in the soul, not luxury: sober reasoning weighs pleasures and pains by their consequences. We satisfy natural and necessary desires, which are easy to fulfill, and drop empty ones like wealth and fame. Prudence is the greatest good, since one can’t live pleasantly without living prudently, honorably and justly. Philosophy is medicine for the soul: it removes the fears of the gods and of death and corrects our desires, producing tranquility.'},
{k:'type',exam:1,q:'Rebuild it on your own: the relative value of pleasure and pain for the Epicureans, and what counts as pleasurable.',m:'Pleasure is the first and natural good and pain the evil, but not every pleasure is to be chosen nor every pain avoided: we weigh their consequences. The highest pleasure is static: freedom from bodily pain and mental disturbance, whose limit is the removal of all pain; simple things like bread, water and friendship give it. Desires are natural and necessary, natural but unnecessary, or empty; the wise satisfy the first and drop the last. Virtue, above all prudence, is the means to this pleasant life, and philosophy cures the fears that disturb it.'}]},

{id:'stoicgod',t:'Is the universe rational?',src:'Cicero, On the Nature of the Gods II (the Stoic Balbus)',goal:'By the end you can explain the Stoic proofs that the cosmos is rational and divine, and what providence means.',steps:[
{k:'say',t:`The Stoics took the opposite view from Epicurus: the universe is not atoms colliding by chance. It is <b>alive, rational and divine</b>, and it cares for us. In Cicero’s dialogue, the Stoic Balbus argues for it.`},
{k:'ask',q:'You walk into a house and find it beautifully arranged and well kept. Would you think it got that way by itself?',o:[
['No. I’d assume someone lives there and runs it',1,'Balbus’ house argument: and the cosmos is far more ordered than any house, so something rational must govern it. (And not for the mice: it’s for gods and humans.)'],
['Yes, things can arrange themselves',0,'Balbus says no one would think that about a well-run house, and the cosmos is far more orderly.']]},
{k:'ask',q:'Look at the heavens: the sun, moon and stars move with perfect regularity, year after year. What does Balbus conclude?',o:[
['Such regular, beautiful order can’t be chance; it shows a governing intelligence',1,'Cleanthes gave four causes of belief in gods; the strongest is the regular motion and beauty of the heavens.'],
['It’s atoms by chance',0,'That is the Epicurean answer. Balbus mocks it: as well think the Annals could be produced by shaking out letters at random.']]},
{k:'say',t:`Now Zeno’s argument, set out like a proof. Look at the scale of nature:`+FIG.scale},
{k:'ask',q:'“What reasons is better than what does not reason. Nothing is better than the universe.” What follows?',o:[
['The universe reasons: it is rational, and so divine',1,'Zeno’s syllogism. And since parts of the universe (us) have reason, the whole can’t lack it.'],
['Humans are the best thing in the universe',0,'Balbus calls that arrogance: humans are imperfect. A being that is perfectly rational must exist, and that is the cosmos itself.']]},
{k:'ask',q:'Chrysippus: “If there is something in nature that human reason and power cannot produce, then what produces it is better than human beings.” What does he mean?',o:[
['Humans can’t make the heavens, so whatever makes them is greater than us: god',1,'Yes. And it would be arrogant to think nothing is better than humans.'],
['Humans could eventually make the heavens',0,'His point: the heavens are beyond any human power, so what made them is greater than us.']]},
{k:'name',term:'The Stoic god and providence',def:'God is the <b>rational, living, fiery breath</b> (pneuma) running through all matter, “craftsmanlike fire”; the cosmos itself is god’s body, wise and divine. <b>Providence</b>: the world is governed by divine reason for the good of rational beings, gods and humans. Fate and providence are the same plan.',plain:'Stoic god = “the reason in everything, which runs it for the best.”'},
{k:'sort',q:'Stoic or Epicurean?',b:['Stoic','Epicurean'],items:[
['The gods govern the world with care for humans',0,'Providence.'],['The gods are untroubled and uninvolved',1,'Blessed and uninvolved.'],
['The cosmos is a living, rational being',0,'Zeno’s argument.'],['The world formed by atoms colliding by chance',1,'Atomism.'],
['Everything happens by fate, which is reason',0,'Fate = providence.'],['A swerve breaks the chain of fate',1,'Lucretius II.']]},
{k:'guided',q:'Review the Stoic arguments for the rationality of the cosmos and the existence and providence of god.',parts:[
{p:'Give the argument from order (the house).',h:'A well-kept house; the heavens.',m:'A well-ordered house implies someone who governs it; the cosmos, and especially the regular heavens, is far more ordered, so a rational power governs it.'},
{p:'Give Zeno’s argument.',h:'What reasons is better…',m:'What reasons is better than what doesn’t; nothing is better than the universe; so the universe reasons. Parts of it have reason, so the whole must.'},
{p:'Give Chrysippus’ argument.',h:'Things humans can’t make.',m:'If something exists that humans can’t make (the heavens), what makes it is better than humans: god.'},
{p:'What is god, for the Stoics?',h:'Fire, breath, reason.',m:'A rational, fiery breath pervading the cosmos; the cosmos itself is divine and wise.'},
{p:'What is providence?',h:'For whom is the world run?',m:'The world is governed by divine reason for the good of gods and humans; fate and providence are one plan.'}],
m:'Balbus argues that the cosmos is rational and divine: a well-ordered house implies a governor, and the heavens’ regular beauty can’t be chance; Zeno: what reasons is better than what doesn’t, and nothing is better than the universe, so the universe reasons; Chrysippus: if something exists that humans can’t make, its maker is better than humans, and that is god. God is the rational fiery breath pervading the cosmos, and the world is governed providentially for gods and humans. This contrasts with Epicurean chance and uninvolved gods.'},
{k:'type',exam:1,q:'Rebuild it on your own: the Stoic proofs that the cosmos is rational and governed by a provident god.',m:'From order: a well-run house implies a master; the cosmos and the regular heavens are far more ordered, so not chance. Zeno: what reasons is better than what doesn’t; nothing is better than the universe; so it reasons. Chrysippus: what humans can’t produce must come from something better than humans. Also the scale of nature: above imperfect human reason there must be a perfectly rational being. God is reason pervading the cosmos, which is itself divine, and providence governs everything for rational beings. Contrast Epicurus.'}]},

{id:'upto',t:'What is up to you?',src:'Epictetus, Handbook · the Stoics on the will',goal:'By the end you can explain what is up to us, why nothing can force your will, and how the Stoic fits into the whole.',steps:[
{k:'say',t:`You’re stuck in traffic and late for something important. You’re furious. Epictetus asks: which part of this situation is actually in your control?`},
{k:'sort',q:'Up to you, or not?',b:['Up to me','Not up to me'],items:[
['the traffic',1,'Other people, roads, timing.'],['how I judge the situation (“this is a disaster”)',0,'Your judgment is yours.'],
['my body getting sick',1,'The body is not up to us.'],['what I want and what I avoid',0,'Desire and aversion are ours.'],
['my reputation',1,'What others think of you is their doing.'],['whether I keep my job',1,'Office is not up to us.'],['whether I agree that something is bad',0,'Assent is up to us.']]},
{k:'say',t:FIG.upto},
{k:'name',term:'What is up to us (eph’ hēmin)',def:'“Some things are up to us and some are not. Up to us are <b>opinion, impulse, desire, aversion</b>: in a word, whatever is our own doing. Not up to us are <b>body, property, reputation, office</b>: whatever is not our own doing.” What is up to us is “by nature free, unhindered”; the rest is “weak, slavish.”',plain:'up to us = “your own judgments and choices, and nothing else.”'},
{k:'ask',q:'So what makes you furious in the traffic, the traffic or something else?',o:[
['My judgment that it’s terrible',1,'“People are disturbed not by things, but by their judgments about things.” Death isn’t terrible, or Socrates would have thought so; the judgment that it is terrible is what’s terrible.'],
['The traffic',0,'Plenty of people sit in the same traffic calmly. What differs is the judgment they make about it.']]},
{k:'ask',q:'A tyrant threatens: “I’ll chain you.” Epictetus replies: “You’ll chain my leg, but…”',o:[
['“…not even Zeus can conquer my will”',1,'Your body can be chained; your will (prohairesis), your power to judge and choose, can’t be forced. Only you can change your own judgment.'],
['“…I’ll escape”',0,'Escape is not up to him. What is up to him is his will, which no one can force.']]},
{k:'ask',q:'Why can’t anyone force you to act against your will?',o:[
['Because action follows your own assent and choice; threats can only work on you if you judge what they threaten (pain, death) to be bad',1,'Yes. If you judge only vice to be bad, a threat to your body has no grip. Even assenting under threat is your own act.'],
['Because people are kind',0,'It’s not about others’ kindness. It’s that the will is the one thing they can’t reach: only your own judgment moves it.']]},
{k:'ask',q:'A wider Stoic image: if your foot had reason, would it always want to stay clean?',o:[
['No. As part of a body, it would sometimes want to step in the mud, for the good of the whole',1,'This is how Stoics see the individual and the cosmos: we are parts of a rational whole, so a wise person wills what happens, as a part willingly serving the whole.'],
['Yes, cleanliness is good',0,'Seen alone, yes. But it’s a part of a body. Stoics say we too are parts of a whole, and the wise person wants what serves it.']]},
{k:'name',term:'Will what happens; play your role',def:'“Don’t seek for things to happen as you wish, but wish them to happen as they do, and your life will go well.” You are “an actor in a play”: choosing the role is not up to you; playing it well is. Since providence orders the whole, the wise person’s good coincides with the good of the community and the cosmos.',plain:'want what happens; play your part well.'},
{k:'guided',q:'According to Epictetus, how is it that you cannot be caused to do anything against your will, and why does this matter for life?',parts:[
{p:'What is up to us, and what is not?',h:'Four of each.',m:'Up to us: opinion, impulse, desire, aversion (our own doing). Not up to us: body, property, reputation, office.'},
{p:'What actually disturbs people?',h:'Things, or…?',m:'Not things, but their judgments about things.'},
{p:'Why can’t you be forced against your will?',h:'What can a tyrant reach?',m:'Others can act on the body, but the will (our judgments and choices) is moved only by our own assent; threats work only if we judge their objects to be bad.'},
{p:'So how should we live?',h:'Desire, aversion, events.',m:'Keep desire and aversion within what is up to us, treat everything else as “nothing to me,” and want things to happen as they do, playing our role well.'}],
m:'Epictetus divides things into what is up to us (opinion, impulse, desire, aversion) and what is not (body, property, reputation, office). We are disturbed not by things but by our judgments about them. Others can chain the body, but the will can be moved only by our own assent, so no one can force it: threats grip us only if we judge their objects bad. So we should place our good only in what is up to us, treat externals as indifferent, wish things to happen as they do, and play our assigned role well, as parts of a providential whole.'},
{k:'type',exam:1,q:'Rebuild it on your own: the Stoic view of what is up to us and its relevance for life.',m:'Some things are up to us, our opinions, impulses, desires and aversions, and these are free and unhindered; others are not, body, property, reputation, office, which are weak and belong to others. Treating the latter as our own makes us hindered and grieving; treating only the former as ours makes us free. People are disturbed not by things but by judgments about them, and the will can’t be forced because only our own assent moves it. So we should desire only virtue, accept events as providence orders them, and play our role well.'}]},

{id:'anger',t:'Can you refuse to be angry?',src:'Seneca, On Anger',goal:'By the end you can explain how anger arises, how far it is in our power, and why “virtue needs no vice to assist it.”',steps:[
{k:'say',t:`Someone throws a ball at your face. Two things happen: you flinch, and a second later you think “that jerk did it on purpose, I’ll get him.”`},
{k:'ask',q:'Which of those two could you have stopped?',o:[
['The second: the thought that I’ve been wronged and should get even',1,'Right. The flinch just happens. The “he wronged me and should pay” is a judgment you agree to, and you can refuse it.'],
['The flinch',0,'The flinch is involuntary: it happens before you think. The judgment after it is the part you control.']]},
{k:'say',t:`Seneca breaks anger into three movements (II.4):`+FIG.anger},
{k:'name',term:'First movements and assent',def:'<b>First movements</b> (shivering, flushing, a jolt) are involuntary and happen even to the wise; they are <b>not yet emotions</b>. Anger proper needs the mind’s <b>assent</b> to the judgment “I have been wronged and ought to be avenged.” “What judgment produces, judgment can remove.”',plain:'the jolt isn’t anger; anger begins when you agree.'},
{k:'ask',q:'Seneca defines anger as…',o:[
['a desire to avenge an injury: “a brief madness”',1,'Yes. It is “the most hideous” emotion: deaf to reason, and against human nature, since humans are born for mutual help and anger for mutual destruction.'],
['a healthy reaction to injustice',0,'That is closer to Aristotle’s view. Seneca says anger is never useful.']]},
{k:'ask',q:'Aristotle said anger, in the right amount, is useful: it fires up soldiers and lets judges punish. Seneca answers that “virtue needs no vice to assist it.” What does he mean?',o:[
['Reason alone can make us brave and punish justly; anger only gets in the way, and a weapon you can’t put down is a master, not a weapon',1,'Yes (I.9). A judge in a rage can’t be fair: “reason wants to give a just decision; anger wants its decision to seem just.”'],
['Virtue is weak without anger',0,'That is Aristotle’s side. Seneca says reason is enough; anger is a vice that takes control.']]},
{k:'ask',q:'Why can’t you just keep anger moderate?',o:[
['Once admitted, it carries you away, like someone thrown off a cliff who can’t stop halfway; the enemy must be stopped at the border',1,'So the Stoic aim is to remove anger entirely, not moderate it, unlike Aristotle’s mean.'],
['You can, with practice',0,'Seneca says no: once reason gives way, it can’t control the fall. So keep anger out entirely.']]},
{k:'sort',q:'Which cure is it?',b:['Delay','Remember we all err','Self-examination'],items:[
['“The greatest remedy for anger is delay.”',0,'The first blow is strongest; time weakens it.'],
['“We are all bad”: others’ faults are before our eyes, our own behind our backs.',1,'The wise person would never stop being angry if they got angry at every wrong.'],
['Each night: “What bad habit have you cured today? What fault have you resisted?”',2,'Sextius’ nightly review, which Seneca imitates.'],
['Plato, raising his hand to strike a slave, held it there: “I am punishing an angry man.”',0,'He stopped and waited.']]},
{k:'guided',q:'To what extent is anger “in our power,” and how does this fit Epictetus?',parts:[
{p:'What part of anger is NOT in our power?',h:'The jolt.',m:'First movements: involuntary physical reactions like flushing or flinching, which even the wise feel; they are not yet anger.'},
{p:'What part IS in our power, and why?',h:'Assent.',m:'Anger proper, since it requires the mind’s assent to the judgment “I’ve been wronged and should be avenged,” and assent is up to us.'},
{p:'How does this fit Epictetus?',h:'Up to us.',m:'For Epictetus, judgments and assent are exactly what is up to us; things don’t disturb us, our judgments do. So anger, being a judgment, is in our power.'},
{p:'Does anger differ from other emotions here?',h:'Stoic emotions are judgments.',m:'For the Stoics all passions involve assent to a judgment, so all are in our power; anger is especially clear because it rests on a judgment of injury and a desire for revenge.'}],
m:'Seneca distinguishes involuntary first movements, which even the wise feel and which are not passions, from anger proper, which requires the mind’s assent to the judgment that one has been wronged and should be avenged. Since assent is up to us, anger is in our power: “what judgment produces, judgment can remove.” This fits Epictetus, for whom our judgments are exactly what is up to us. Because it can’t be moderated once admitted, anger should be kept out entirely; reason suffices for courage and justice, since “virtue needs no vice to assist it.”'},
{k:'type',exam:1,q:'Rebuild it on your own: Seneca’s view of anger and its role in a good life.',m:'Anger is the desire to avenge an injury, a brief madness contrary to human nature. Against Aristotle, it is never useful: reason suffices for courage and just punishment, and virtue needs no vice to assist it. Anger arises in stages: involuntary first movements, then the mind’s assent to the judgment that one has been wronged, then uncontrolled revenge. Since it depends on assent, it is in our power and should be stopped at the start, not moderated. Cures: delay, remembering that we all err, nightly self-examination.'}]},

{id:'otio',t:'Can a Stoic retire from politics?',src:'Seneca, On Leisure (De Otio)',goal:'By the end you can explain the two commonwealths, the charge of Epicureanism, and how Seneca’s view of contemplation compares with Plato and Aristotle.',steps:[
{k:'say',t:`The Stoics taught that a wise person should take part in public life. Epicurus taught the opposite: “live unnoticed,” stay out of politics. Seneca, a Stoic, argues for withdrawing into philosophy. Critics pounced.`},
{k:'ask',q:'Why might Seneca be accused of turning Epicurean?',o:[
['Because withdrawing from politics into a private life of study is what Epicurus recommended, and Stoics were supposed to serve the state',1,'Yes. Zeno said: take part in public affairs unless something prevents you; Epicurus: don’t, unless something forces you. Seneca has to show his retreat is Stoic.'],
['Because he praises pleasure',0,'The issue isn’t pleasure: it is withdrawing from public life, which was the Epicurean position.']]},
{k:'say',t:`Seneca’s answer is a picture of two commonwealths:`+FIG.commons},
{k:'ask',q:'If you belong to the great commonwealth of all gods and humans, can you serve it while away from politics?',o:[
['Yes: by studying nature and virtue and teaching others, you serve all humans and the gods, even in leisure',1,'That is the point of the metaphor: leisure can be service to the greater commonwealth.'],
['No: only political office serves',0,'Seneca says we can serve the great commonwealth “even in leisure,” perhaps better, by inquiring into virtue and nature.']]},
{k:'ask',q:'When is it right to withdraw from the small commonwealth?',o:[
['When the state is too corrupt to be helped, or won’t accept the wise person, or he has no influence or health: as you wouldn’t launch a leaky ship',1,'Seneca adds that no actual state would accept the wise person, so the excuse always applies.'],
['Whenever politics is boring',0,'He needs a principled reason: a state too corrupt to help, or one that won’t accept the wise.']]},
{k:'ask',q:'Seneca says nature made us for two things. Which?',o:[
['Contemplation and action: “nature wished me to do both: to act and to have leisure for contemplation”',1,'Contemplation itself is a kind of action that benefits others.'],
['Pleasure and pain',0,'That’s Epicurus’ framework. Seneca’s pair is contemplation and action.']]},
{k:'sort',q:'Who says it?',b:['Plato','Aristotle','Seneca'],items:[
['The philosopher must go back down into the cave and rule',0,'Republic VII.'],
['In a corrupt city, the philosopher shelters like a man behind a wall in a storm',0,'Republic VI.'],
['Contemplation is the highest, most godlike happiness',1,'NE X.'],
['Even in leisure we serve the great commonwealth of gods and humans',2,'De Otio.'],
['No existing state would accept the wise person',2,'De Otio.']]},
{k:'guided',q:'What is the metaphor of the two commonwealths supposed to show?',parts:[
{p:'What are the two commonwealths?',h:'Small and great.',m:'The small one is the city we happen to be born in; the great one embraces gods and all humans, bounded by the sun’s course.'},
{p:'What’s the problem Seneca is answering?',h:'Stoics vs Epicurus on public life.',m:'Stoics are supposed to engage in public life; withdrawing looks Epicurean.'},
{p:'How does the metaphor answer it?',h:'Serving the great one.',m:'One can serve the great commonwealth even in leisure, by inquiring into nature and virtue and teaching others, so withdrawal isn’t abandoning duty.'},
{p:'How does this compare with Plato?',h:'Ideal city vs actual cities.',m:'Like Plato’s ideal city vs ordinary cities: the philosopher belongs to a better city than any existing one; in a corrupt city Plato’s philosopher shelters “behind a wall,” though in the ideal city he must rule.'}],
m:'Seneca distinguishes the small commonwealth we are born into from the great commonwealth of gods and humans. The Stoics urge public service, so his withdrawal looks Epicurean, but he argues we can serve the great commonwealth even in leisure, through the study of nature and virtue, especially when the state is too corrupt or won’t accept the wise. Nature made us for both action and contemplation. Like Plato’s contrast between the ideal city and actual cities, the wise person’s true city is larger than any existing state; unlike Aristotle, who ranks contemplation highest for its own sake, Seneca justifies it partly as service to others.'},
{k:'type',exam:1,q:'Rebuild it on your own: Seneca on leisure and the two commonwealths.',m:'Stoics are expected to engage in politics, so retreating into philosophy invites the charge of Epicureanism. Seneca answers with two commonwealths: the small one we are born into and the great one of gods and humans. We can serve the great one even in leisure, by studying nature and virtue and teaching others, and withdrawal is justified when the state is corrupt or won’t accept the wise. Nature made us for both action and contemplation. Compare Plato’s ideal city vs actual cities, and Aristotle’s ranking of contemplation in NE X.'}]},

{id:'sext',t:'Can you live without beliefs?',src:'Sextus Empiricus, Outlines of Pyrrhonism I',goal:'By the end you can explain skepticism as an ability, the modes, living by appearances, the skeptical phrases, and how Pyrrhonists differ from other skeptics.',steps:[
{k:'say',t:`Honey tastes sweet to you. To someone with jaundice, it tastes bitter. Which one is right about how the honey really is?`},
{k:'ask',q:'Can you settle it?',o:[
['Not obviously: I can say how it appears to each of us, but deciding which appearance shows how it really is needs a standard, which is itself disputed',1,'That is the skeptic’s move. You can say “it appears sweet to me”; whether it IS sweet, you suspend judgment.'],
['Yes: the healthy person is right',0,'Why trust the healthy person? Because they’re normal? That just assumes a standard. The skeptic notes the dispute and doesn’t decide.']]},
{k:'say',t:`Sextus says there are three kinds of thinkers: <b>dogmatists</b> claim to have found the truth; <b>Academics</b> say it can’t be found; <b>skeptics</b> are still searching. Skepticism is not a theory, but a practice:`+FIG.skep},
{k:'name',term:'Skepticism (Pyrrhonism)',def:'“An <b>ability</b> to set out oppositions among appearances and thoughts in any way at all, so that, because of the <b>equal force</b> of the opposed things, we come first to <b>suspension of judgment</b> and then to <b>tranquility</b>” (I.8).',plain:'skepticism = “the skill of balancing arguments until you stop judging, and then you’re calm.”'},
{k:'ask',q:'The painter Apelles couldn’t paint the foam on a horse’s mouth. Frustrated, he threw his sponge at the painting, and it made the perfect foam. Why does Sextus tell this story?',o:[
['Skeptics sought tranquility by deciding what’s true and failed; when they suspended judgment, tranquility followed by chance, “as a shadow follows a body”',1,'Yes (I.28–29).'],
['To show painting is hard',0,'It’s about tranquility arriving when you stop trying to decide.']]},
{k:'sort',q:'Which mode (way of producing suspension) is it?',b:['Differences among animals','Differences among humans','Differences among the senses','Circumstances','Customs and laws'],items:[
['Honey tastes sweet to one person, bitter to someone with jaundice',3,'A circumstance (health, illness) changes the appearance.'],
['Dogs find some smells pleasant that disgust us',0,'Animals perceive differently.'],
['A painting looks three-dimensional to the eyes but feels flat to the touch',2,'The senses disagree.'],
['One person loves a food another finds revolting',1,'Humans differ.'],
['One people holds a practice shameful that another holds fine',4,'The mode from customs and laws.']]},
{k:'say',t:`Those come from the <b>ten modes</b> (Aenesidemus). Sextus also gives <b>five modes</b> (Agrippa) that work on any argument: <b>dispute</b> (people disagree), <b>infinite regress</b> (every proof needs a proof), <b>relativity</b> (things appear relative to something), <b>hypothesis</b> (stopping at an unproved assumption), and <b>circularity</b> (proving A by B and B by A).`},
{k:'ask',q:'If skeptics suspend judgment about everything, how do they get through the day? Won’t they walk off cliffs?',o:[
['They live by appearances, without belief: following nature, the necessity of feelings, laws and customs, and the teaching of skills',1,'The fourfold guide to life (I.23–24): you eat when hungry, follow your city’s customs, practice your trade, all without claiming to know how things really are.'],
['They don’t act',0,'Sextus says they act: by following appearances, not beliefs about hidden reality.']]},
{k:'ask',q:'Does the skeptic deny that honey appears sweet?',o:[
['No. They assent to appearances (it appears sweet), and suspend judgment only about how it really is, the non-evident',1,'So the skeptic “doesn’t dogmatize”: no assent to claims about what is non-evident.'],
['Yes, they deny everything',0,'Denying is a dogmatic claim too. They accept that it appears sweet; they suspend on whether it is.']]},
{k:'ask',q:'The skeptic says “I determine nothing” and “no more this than that.” Isn’t that itself a dogmatic claim?',o:[
['No. These phrases report how things appear to the skeptic now; and they apply to themselves too, like purgative drugs that flush themselves out along with everything else',1,'Yes (I.187–206). The phrases cancel themselves along with what they target.'],
['Yes, so skepticism refutes itself',0,'Sextus anticipates this: the phrases are reports of appearances, not claims, and they include themselves, like a purge.']]},
{k:'guided',q:'How does Sextus think a skeptic should live without beliefs?',parts:[
{p:'What is skepticism, according to Sextus?',h:'An ability to…',m:'An ability to set out opposing appearances and arguments so they have equal force, leading to suspension of judgment and then tranquility.'},
{p:'What does the skeptic suspend judgment about, and what not?',h:'Appearances vs the non-evident.',m:'About how things really are (the non-evident); not about appearances: they accept that honey appears sweet.'},
{p:'What guides their action?',h:'Four things.',m:'Appearances: the guidance of nature, the necessity of feelings (hunger, thirst), the tradition of laws and customs, and the teaching of skills.'},
{p:'How do they talk about their own view?',h:'Purgatives.',m:'Skeptical phrases (“no more,” “I determine nothing”) only report appearances and apply to themselves too, like purgatives.'}],
m:'For Sextus, skepticism is an ability to oppose appearances and arguments so that they have equal force, leading to suspension of judgment and then tranquility, which follows by chance, like Apelles’ sponge. The skeptic suspends judgment about the non-evident, how things really are, but assents to appearances, and lives by them: by nature’s guidance, the necessity of feelings, laws and customs, and skills. Skeptical phrases report appearances and apply to themselves, like purgatives. Unlike Academics, who assert that nothing can be known, Pyrrhonists keep investigating.'},
{k:'type',exam:1,q:'Rebuild it on your own: the skeptical modes, how they’re used, and how the skeptic lives.',m:'Skepticism is an ability to set appearances and arguments against each other with equal force, leading to suspension of judgment and then tranquility. The ten modes oppose appearances by differences among animals, humans, senses, circumstances, positions, customs, and so on; the five modes (dispute, regress, relativity, hypothesis, circularity) block any proof. The skeptic assents only to appearances and suspends on the non-evident, living by nature, feelings, customs and skills. The skeptical phrases report appearances and purge themselves. Unlike dogmatists and Academics, skeptics are still searching.'}]},

{id:'exam',t:'Put it all together',src:'Study guide questions',goal:'Answer the study guide’s Hellenistic questions from memory. Graded gently, on whether you get the key argument.',steps:[
{k:'type',exam:1,q:'Why can Epicureans say “death is nothing to us”?',m:'All good and bad lie in sensation and death is its privation; when we exist death is not present, and when it is, we do not exist; the soul is atomic and scatters (Lucretius), and the time after death mirrors the time before birth; so only the empty fear of death harms us.'},
{k:'type',exam:1,q:'What are the Epicureans’ views on the gods and their involvement in human affairs?',m:'The gods exist, as our shared preconception shows, and are blessed and immortal; therefore untroubled and uninvolved: they neither made nor run the world, nor feel anger or favor. Events come from atoms. So fear of the gods is groundless; impiety is attaching the many’s opinions to the gods.'},
{k:'type',exam:1,q:'What is the relative value of pleasure and pain for the Epicureans, and what counts as pleasurable?',m:'Pleasure is the good and pain the evil, but we weigh them by consequences. The highest pleasure is absence of bodily pain and mental disturbance, whose limit is the removal of pain; simple things and friendship give it. Desires are natural and necessary, natural and unnecessary, or empty. Prudence is the greatest good; philosophy is the cure.'},
{k:'type',exam:1,q:'What is the significance of the swerve for Epicurean physics and ethics?',m:'Atoms falling straight would never collide; the swerve starts collisions and so the formation of worlds. It also breaks the chain of fate, making free will possible. This serves ethics: we are not determined, and with physics removing the fear of gods and death, we can pursue tranquility.'},
{k:'type',exam:1,q:'What are the Stoic arguments for the rationality of the cosmos and the existence and providence of god?',m:'Order: a well-run house implies a master, and the cosmos is far more ordered. Zeno: what reasons is better than what doesn’t; nothing is better than the universe; so it reasons. Chrysippus: what humans can’t make must come from something better than humans. God is reason pervading the cosmos, which is governed providentially for gods and humans.'},
{k:'type',exam:1,q:'According to Epictetus, how is it that you cannot be caused to do anything against your will?',m:'Only opinion, impulse, desire and aversion are up to us; body, property, reputation, office are not. We are disturbed by judgments, not things. Others can act on the body, but only our own assent moves the will, so threats grip us only if we judge their objects bad. So we place our good in what is up to us and accept the rest.'},
{k:'type',exam:1,q:'To what extent is anger “in our power,” for Seneca?',m:'First movements are involuntary and not yet anger; anger proper requires assent to the judgment that one has been wronged and should be avenged, so it is in our power and can be refused. It should be kept out entirely, since once admitted it can’t be moderated; virtue needs no vice to assist it. This fits Epictetus: judgments are up to us.'},
{k:'type',exam:1,q:'What is the metaphor of Seneca’s two commonwealths supposed to show?',m:'There is the small commonwealth of one’s city and the great one of gods and humans. A Stoic can serve the great one even in leisure, through philosophy, so withdrawal isn’t abandoning duty or turning Epicurean, especially when states are corrupt. Compare Plato’s ideal vs actual cities.'},
{k:'type',exam:1,q:'How does Sextus think a skeptic should live without beliefs?',m:'Skepticism is an ability to oppose appearances and arguments with equal force, leading to suspension and then tranquility. The skeptic suspends judgment on the non-evident but assents to appearances and lives by them: nature, feelings, laws and customs, skills. Skeptical phrases report appearances and purge themselves.'}]}
];
