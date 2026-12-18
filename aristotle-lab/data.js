// Lessons. Step kinds: say (text/figure), ask (multiple choice, retry until right),
// sort (classify items into bins), name (Aristotle's term revealed), fill (type the missing words),
// type (explain in your own words; Claude checks and corrects misconceptions).
const FIG={
grid:`<div class="g2"><div></div><div class="gh">Said of something<br><small>(tells you what it is)</small></div><div class="gh">Not said of anything</div>
<div class="gh side">Not in anything</div><div class="gc s">Said of, not in<br><b>the kinds a thing belongs to</b></div><div class="gc p">Neither<br><b>the individual thing</b></div>
<div class="gh side">In something<br><small>(depends on it, as a feature)</small></div><div class="gc">Both<br><b>general features</b></div><div class="gc">In, not said of<br><b>one particular feature</b></div></div>`,
tree:`<div class="tree"><span>animal</span><i>said of ↓</i><span>human</span><i>said of ↓</i><span class="hot">Socrates</span><i>← in him: </i><span class="ft">this paleness · this knowledge of grammar · being in the agora</span></div>`,
clay:`<div class="chg"><div class="box">lump of clay<br><small>no bowl shape</small></div><div class="arr">→</div><div class="box">bowl<br><small>bowl shape</small></div></div>
<div class="chg3"><div><b>Stays:</b> the clay</div><div><b>Lost:</b> the lack of a bowl shape</div><div><b>Gained:</b> the bowl shape</div></div>`,
statue:`<div class="st"><svg viewBox="0 0 220 230" aria-label="statue with four causes"><rect x="70" y="190" width="80" height="24" rx="3" class="ped"/><circle cx="110" cy="48" r="20" class="fig"/><path d="M88 70h44l10 70-12 50H90L78 140z" class="fig"/><path d="M132 80l34 -30" class="fig" stroke-width="8"/></svg>
<ul><li><b>Material cause</b>: what it's made of. <i>The bronze.</i></li><li><b>Formal cause</b>: what it is, its shape or definition. <i>The figure of Athena.</i></li><li><b>Efficient cause</b>: what started the change. <i>The sculptor (really, the art of sculpture in him).</i></li><li><b>Final cause</b>: what it's for. <i>To honor the goddess.</i></li></ul></div>`,
greek:`<div class="ladder"><div><b>Could come to have it</b><span>Maria, a baby. She could learn Greek someday.</span><small>first potentiality</small></div><div><b>Has it, not using it</b><span>Nikos, fluent in Greek, asleep.</span><small>first actuality (= second potentiality)</small></div><div><b>Using it right now</b><span>Eleni, reading Homer in Greek.</span><small>second actuality</small></div></div>`,
souls:`<div class="nest"><div class="n3"><span>Rational: thinking, deliberating <small>(humans)</small></span><div class="n2"><span>Perceptive: senses, desire, moving <small>(animals)</small></span><div class="n1"><span>Nutritive: eating, growing, reproducing <small>(every living thing)</small></span></div></div></div></div><p class="cap">Each higher soul contains the lower ones, “as a square contains a triangle” (DA II.3).</p>`,
spectrum:`<div class="spec"><div class="bar"></div><div class="ends"><span>Pure potential<br><small>matter, could be anything</small></span><span>Pure actuality<br><small>form with no matter</small></span></div>
<ol class="pts"><li style="--x:6%">lump of bronze</li><li style="--x:28%">statue</li><li style="--x:48%">living body <small>(soul = its form)</small></li><li style="--x:70%">intellect <small>(maybe separable)</small></li><li style="--x:94%">unmoved mover <small>(god)</small></li></ol></div>`,
know:`<div class="ladder five"><div><b>Perception</b><span>fire is hot</span></div><div><b>Memory</b><span>many perceptions kept</span></div><div><b>Experience</b><span>this cure helped Callias, and Socrates…</span></div><div><b>Art / science</b><span>knows why: it helps everyone with this fever</span></div><div><b>Wisdom</b><span>first causes and principles</span></div></div>`
};

const L=[
{id:'cat',t:'Things and their features',src:'Categories 1–5',goal:'By the end you can explain “said of” vs “in” and primary vs secondary substance, and sort anything into Aristotle’s four boxes.',steps:[
{k:'say',t:`Start with something simple. Picture Socrates standing in the marketplace. Lots of sentences are true of him:<ul><li>Socrates is a human.</li><li>Socrates is an animal.</li><li>Socrates is pale.</li><li>Socrates knows grammar.</li><li>Socrates is in the marketplace.</li></ul>Aristotle’s <i>Categories</i> asks a simple-sounding question: <b>are all these sentences doing the same job?</b>`},
{k:'ask',q:'Which of these could stop being true while Socrates is still Socrates?',o:[
['Socrates is a human',0,'If he stopped being human, there would be no Socrates left. That sentence is about <b>what he is</b>.'],
['Socrates is pale',1,'Right. He could get a tan tomorrow and still be Socrates. “Pale” is about <b>what he’s like</b>, not what he is.'],
['Socrates is an animal',0,'Same as “human”: stop being an animal and Socrates is gone. That’s about <b>what he is</b>.']]},
{k:'say',t:`So there are two kinds of things you can say about Socrates: <b>what he is</b> (human, animal) and <b>what he’s like or has</b> (pale, knows grammar, is in the marketplace). Now a sharper test, which is the one Aristotle actually uses.`},
{k:'ask',q:'“Human” means, roughly, “rational animal.” Is Socrates a rational animal?',o:[
['Yes',1,'Right. When “human” applies to Socrates, its <b>whole definition</b> applies to him too. The word and its meaning both carry over.'],
['No',0,'He is: Socrates is a human, and a human is a rational animal, so Socrates is a rational animal. The definition carries over.']]},
{k:'ask',q:'“Pale” (the color) means something like “a light color.” Is Socrates a light color?',o:[
['Yes',0,'Socrates isn’t a color! He <b>has</b> a color. We can call him pale, but the definition of the color is not true of him.'],
['No: he isn’t a color, he has one',1,'Exactly. The word fits him, the definition doesn’t. So “pale” doesn’t tell us what Socrates is. It tells us about something that is <b>in</b> him.']]},
{k:'type',q:'In your own words: what is the difference between the way “human” applies to Socrates and the way “pale” applies to him?',m:'“Human” tells you what Socrates is: both the word and its definition (rational animal) are true of him. “Pale” only describes a feature he has: we can call him pale, but the definition of the color is not true of him, because he is not a color; the color is in him.'},
{k:'name',term:'Said of a subject',def:'X is <b>said of</b> Y when X tells you <b>what Y is</b>: both X’s name and its definition apply to Y. “Human” is said of Socrates. “Animal” is said of “human,” and so also of Socrates (Cat. 3).',plain:'said of = “tells you what it is.”'},
{k:'say',t:`Now the other kind of thing. Socrates’ paleness has to be <i>somewhere</i>. Where does it live, and what does it depend on?`},
{k:'ask',q:'Could this particular paleness, the paleness of Socrates’ skin right now, exist if Socrates vanished?',o:[
['No',1,'Right. That paleness exists only as the paleness of his skin. It <b>depends on him</b> to exist.'],
['Yes',0,'Where would it be? A patch of pale with nothing pale under it? Aristotle says it cannot exist apart from what it is in.']]},
{k:'ask',q:'Is the paleness a <b>part</b> of Socrates, the way his hand is?',o:[
['Yes, it’s part of him',0,'A part is a piece: his hand is a chunk of him, made of flesh, and could be cut off. Paleness isn’t a piece you could remove and set on the table. It’s a feature of the whole.'],
['No: it’s in him, but not as a piece',1,'Yes. That is exactly Aristotle’s qualification: in something, <b>not as a part</b>.']]},
{k:'name',term:'In a subject',def:'X is <b>in</b> a subject when it is in something, <b>not as a part</b> of it, and <b>cannot exist apart</b> from what it is in (Cat. 2, 1a24–25). Socrates’ paleness is in his body; his knowledge of grammar is in his soul.',plain:'in = “depends on something else to exist, as a feature of it.”'},
{k:'fill',q:'X is ___ a subject when it is in something, not as a ___ of it, and cannot exist ___ from what it is in.',a:['in','part','apart|separately|without it']},
{k:'say',t:`Two yes/no questions give four boxes. Ask of anything: <b>(1)</b> is it said of something (does it tell you what something is)? <b>(2)</b> is it in something (does it depend on something, as a feature)? Here is Aristotle’s chart (Cat. 2):`+FIG.grid},
{k:'sort',q:'Put each one in its box.',grid:1,b:['Said of, not in','Neither','Both said of and in','In, not said of'],items:[
['Socrates',1,'An individual: not said of anything (nothing is “a Socrates”), not in anything. Primary substance.'],
['human',0,'Says what Socrates is, so it is said of him. It is not a feature living in him. A species: secondary substance.'],
['animal',0,'Said of human, and so of Socrates. Not in anything. A genus: secondary substance.'],
['this particular paleness (of Socrates’ skin)',3,'It is in Socrates’ body. It is a single particular, so it is not said of anything.'],
['this particular knowledge of grammar, in Socrates’ soul',3,'In his soul, and particular, so not said of anything. Aristotle’s own example.'],
['knowledge (in general)',2,'Aristotle’s own example: knowledge is in the soul, and it is said of grammar, since grammar is a kind of knowledge.'],
['color (in general)',2,'In bodies, and said of white, since white is a kind of color.'],
['this horse',1,'An individual, like Socrates. Primary substance.'],
['two-footed (what marks off humans among animals)',0,'Tricky. A differentia tells you what kind of thing something is, so it is said of humans, and Aristotle says it is not in them (Cat. 5, 3a21). It goes with the substances.']]},
{k:'say',t:`Look at the “Neither” box: Socrates, this horse. Everything else is either <b>said of</b> them or <b>in</b> them. They are the bottom layer that everything else rests on.`+FIG.tree},
{k:'ask',q:'Thought experiment: delete every individual thing, every particular human, horse and tree. What happens to “human” and to “pale”?',o:[
['They still exist, as Forms or ideas',0,'That is Plato’s view: Forms exist on their own. Aristotle says no: “human” exists only as what individual humans are, and paleness only in pale things.'],
['They disappear too: there’d be nothing for them to be said of or in',1,'Right. “If the primary substances did not exist, it would be impossible for any of the other things to exist” (Cat. 5, 2b5–6).']]},
{k:'name',term:'Primary substance',def:'The individual thing, <b>this man, this horse</b>: <b>neither said of nor in</b> a subject. Everything else is either said of primary substances or in them, so if they did not exist, nothing else would.',plain:'primary substance = “the individual, the bottom layer.”'},
{k:'name',term:'Secondary substance',def:'The <b>species and genus</b> of a primary substance (human, animal): <b>said of</b> individuals, <b>not in</b> them. They count as substances because they say what a substance is. The <b>species is more a substance than the genus</b>: it is closer to the individual and says more about it (“human” tells you more about Socrates than “animal”).',plain:'secondary substance = “the kind the individual is.”'},
{k:'ask',q:'Socrates is pale in winter and tanned in summer, and stays the same Socrates. Can a particular paleness become tanned while staying the same paleness?',o:[
['No. Only a substance can take on opposites while staying one and the same thing',1,'That is what Aristotle calls the most distinctive mark of substance (Cat. 5, 4a10).'],
['Yes, colors change',0,'The color doesn’t change into its opposite and stay the same color; one color replaces another. It is <b>Socrates</b> who stays the same while taking on opposites.']]},
{k:'ask',q:'Last check: which of these is NOT a mark of substance in the Categories?',o:[
['It is not in a subject',0,'That IS a mark of substance: secondary substances are said of, but never in.'],
['It can take on opposites while staying one and the same',0,'That IS a mark: the most distinctive one.'],
['It admits of more and less: one man can be more a man than another',1,'Right, that is NOT a mark. Aristotle says substance does <b>not</b> admit of more and less: no man is more a man than another. Qualities like hot or pale do.']]},
{k:'type',exam:1,q:'Exam version: explain the difference between primary and secondary substance, and between “said of” and “in,” using Aristotle’s examples.',m:'Primary substances are individuals (this man, this horse): neither said of nor in a subject. Everything else is said of them or in them, so if they did not exist nothing else would. Secondary substances are their species and genera (man, animal): said of the individual, since both name and definition apply (Socrates is a man, a rational animal), but not in it. “In a subject” means present in something, not as a part, and unable to exist apart from it, like this paleness in a body or this grammatical knowledge in a soul; such things are only named after their subject, not defined by it. Some things are both said of and in a subject: knowledge is in the soul and said of grammar.'}]},

{id:'chg',t:'How can anything change?',src:'Physics I.7–9',goal:'By the end you can explain matter, form and privation, and how they solve Parmenides’ puzzle about coming to be.',steps:[
{k:'say',t:`An old puzzle stumped Greek philosophers. When something comes to be, where does it come from? Either from <b>something that already is</b>, but then it was already there, so nothing new came to be. Or from <b>what is not</b>, but nothing comes from nothing. So, said Parmenides, <b>change is impossible</b>. Aristotle’s answer starts from something ordinary.`},
{k:'say',t:`Take a lump of clay and shape it into a bowl.`+FIG.clay},
{k:'ask',q:'What is still there after the change?',o:[
['The clay',1,'Yes. Something has to stay through the change, or it would not be one thing changing.'],
['The lumpy shape',0,'The lumpy shape is exactly what is gone.'],
['The bowl shape',0,'That is new. It was not there before.']]},
{k:'ask',q:'What was there before, and is gone now?',o:[
['The clay',0,'The clay is still here: it is now bowl-shaped clay.'],
['Its lack of a bowl shape',1,'Right. Before, the clay <b>lacked</b> the shape. That lack is what disappears.']]},
{k:'ask',q:'What is there now that wasn’t there before?',o:[['The bowl shape',1,'Yes. The clay has gained a shape it lacked.'],['More clay',0,'No clay was added. Same clay, new shape.']]},
{k:'say',t:`So every change has three ingredients: <b>something that stays</b>, <b>something it lacked at the start</b>, and <b>something it gains</b>. Aristotle’s own examples: “the unmusical man becomes musical,” and bronze becomes a statue.`},
{k:'name',term:'Matter (the underlying subject), privation, form',def:'<b>Matter / subject</b>: what stays through the change (the clay, the man, the bronze).<br><b>Privation</b>: the lack of the form at the start (no bowl shape, being unmusical).<br><b>Form</b>: what it gains (the bowl shape, being musical).',plain:'matter = what stays · privation = what it lacked · form = what it gets.'},
{k:'sort',q:'Sort the pieces of each change.',b:['Matter / subject (stays)','Privation (the lack at the start)','Form (gained)'],items:[
['in “the unmusical man becomes musical”: the man',0,'He stays through the change.'],
['in “the unmusical man becomes musical”: unmusical',1,'This is what he lacked, and it is gone afterward.'],
['in “the unmusical man becomes musical”: musical',2,'This is what he gains.'],
['in “bronze becomes a statue”: the bronze',0,'It stays: the statue is bronze.'],
['in “bronze becomes a statue”: shapelessness',1,'The lack of the statue’s shape.'],
['in “bronze becomes a statue”: the statue’s shape',2,'What the bronze gains.'],
['in “a seed becomes an oak”: the seed’s material',0,'It persists and is built on, taking on the oak’s form.']]},
{k:'ask',q:'Why can’t “unmusical” be the thing that stays?',o:[
['Because it doesn’t stay: it is replaced by musical',1,'Right. An opposite never survives into its opposite. The man survives; the unmusicality doesn’t.'],
['Because it is a substance',0,'It is not a substance; it is a feature in the man. And it is precisely what gets lost.']]},
{k:'ask',q:'Back to Parmenides. Did the bowl come from “what is not”?',o:[
['Yes. It came from nothing',0,'The bowl came from clay, which very much existed.'],
['It came from the clay, which is; from “what is not” (the lack of a bowl shape) only incidentally',1,'That is Aristotle’s answer. Nothing comes from sheer nothing. Things come from a subject that is, which lacks the form. “Coming from what is not” only means coming from the privation, and that is incidental to the subject.']]},
{k:'ask',q:'How many principles of change does Aristotle count?',o:[
['Two: the opposites (form and privation)',0,'Close, but the opposites cannot act on each other with nothing underneath. Something must take them on.'],
['Three: the subject, plus form and privation. In one sense two, in another three',1,'Right. Aristotle says the principles are in one sense two (the opposites) and in another three (add the subject that underlies them).'],
['Four: the four causes',0,'The four causes come in Physics II. Physics I is about matter, form and privation.']]},
{k:'type',q:'In your own words: why does every change need something that stays the same?',m:'If nothing stayed, it would not be one thing changing; it would be one thing vanishing and another appearing from nothing. A change is something going from lacking a form to having it, so there has to be a subject or matter that first lacks the form and then has it.'},
{k:'ask',q:'Connect it to the Categories. There, Socrates was primary substance, the bottom layer. But Socrates was born. What must underlie the coming-to-be of a substance like him?',o:[
['Matter, which takes on the form of a human',1,'Right. Substances themselves come to be from matter that takes on a form. So Physics I opens up the Categories’ individual: the individual substance turns out to be <b>matter plus form</b>.'],
['Nothing. Substances just appear',0,'That is exactly what Parmenides would pounce on. Even a substance comes from something: matter (the seed, the material in the mother) that gains a form.']]},
{k:'name',term:'Hylomorphism',def:'From <i>hylē</i> (matter) and <i>morphē</i> (form): every natural thing is <b>matter organized by a form</b>. Introduced in Physics I to explain change, it becomes Aristotle’s account of what substances are, and later of how soul relates to body.',plain:'hylomorphism = “matter + form.”'},
{k:'fill',q:'Change needs three principles: the underlying ___ that stays, the ___ it lacks at the start, and the ___ it gains.',a:['matter|subject|substratum','privation|lack','form']},
{k:'type',exam:1,q:'Exam version: how does Aristotle use matter and form to solve the puzzle about coming to be in Physics I, and how does this relate to the Categories’ primary substance?',m:'Parmenides argued that coming to be is impossible, since a thing would have to come from what is (and so already exist) or from what is not (and nothing comes from nothing). Aristotle analyzes every change into three principles: a subject or matter that persists, a privation it starts with, and a form it acquires (the unmusical man becomes musical; bronze becomes a statue). The change comes from the subject, which is, and only incidentally from what is not, the privation. Even substances come to be in this way, from matter that takes on a form, so the Categories’ primary substance, the individual, is now analyzed as a compound of matter and form: change always requires something that remains.'}]},

{id:'form',t:'What makes a thing what it is?',src:'Physics II.1–2 · Aristotle vs Plato',goal:'By the end you can explain what form is, how it differs from Plato’s Forms, and what “nature” means.',steps:[
{k:'say',t:`Here is a pile of bricks and timber. Here is a house built from <b>exactly</b> those bricks and that timber. Same stuff.`},
{k:'ask',q:'What is different about the house?',o:[
['It has an extra ingredient',0,'Add one more brick to the pile and you still have a pile. No extra material turns it into a house.'],
['The stuff is arranged in a certain way, so that it does something: shelters people',1,'Yes. The difference is organization: the way this material is put together, and what that arrangement lets it do.']]},
{k:'say',t:`That organization is what Aristotle calls the <b>form</b>. Notice what form is <b>not</b>: it is not another piece of material you could add, and it is not somewhere else. It is <b>the way this material is</b>.`},
{k:'ask',q:'Plato says a house is a house because it shares in the Form of House, which exists on its own, outside space and time. Where is Aristotle’s form of the house?',o:[
['In a separate realm',0,'That is Plato.'],
['Right here, in the house: it is the house’s own arrangement',1,'Yes. For Aristotle, forms exist only in the things whose form they are (god, and perhaps the intellect, are the exceptions). Take away every house and there is no house-form left over.']]},
{k:'sort',q:'Plato or Aristotle?',b:['Plato','Aristotle','Both'],items:[
['Forms exist separately from the things that share in them',0,'Plato’s Forms (Phaedo, Republic).'],
['A form exists only in the things it is the form of',1,'Aristotle’s form: the organization of this matter.'],
['The individual, this man, is the most basic thing there is',1,'Primary substance, Categories.'],
['The most real things are unchanging, intelligible Forms',0,'Plato: the divided line, the sun.'],
['To understand a thing, grasp its form and what it is for',2,'Both: Plato’s Form of the Good, Aristotle’s formal and final causes.'],
['Change requires a matter that persists, plus form and privation',1,'Physics I.'],
['Separate Forms can’t explain change or motion: they just sit there',1,'Aristotle’s main complaint about Plato’s Forms.']]},
{k:'say',t:`Now an objection from Antiphon: “Bury a wooden bed. If it could sprout, a tree would come up, not a bed. So the bed’s real nature is the <b>wood</b>, its matter. The shape is just an arrangement imposed on it.”`},
{k:'ask',q:'Aristotle says a thing’s nature is MORE its form than its matter. Which reason is his?',o:[
['A thing is more what it is when it is actually organized than when it is only potentially so. And a human comes from a human, though a bed doesn’t come from a bed',1,'Yes. A bed’s form is imposed from outside by a carpenter, so it is not its nature. But natural things <b>pass on their form</b>: humans produce humans. Flesh and bone that could become a human are not yet one.'],
['Because matter doesn’t really exist',0,'Aristotle never says that. Matter is real; it is just not the whole story, and not the main part.']]},
{k:'name',term:'Nature (phusis)',def:'An <b>inner source of change and rest</b> in a thing (Physics II.1). A plant grows by itself; a bed doesn’t make itself. Nature is both matter and form, but <b>more form</b>.',plain:'nature = “what makes a thing grow and act from inside.”'},
{k:'ask',q:'“Snub” means a nose that curves inward. “Concave” just means curving inward. What’s the difference?',o:[
['“Snub” only makes sense in a nose; “concave” can be thought without any particular material',1,'Yes. Natural things are like snubness: their form is always form <b>in this kind of matter</b>. That is why the natural scientist studies both form and matter, unlike the mathematician.'],
['There is none',0,'Try it: could a bowl be snub? “Snub” includes the nose. “Concave” doesn’t include any material.']]},
{k:'type',exam:1,q:'Exam version: what is the relationship between Aristotle’s “form” and Plato’s “Forms”?',m:'For Plato, the Forms are separate, unchanging realities that particulars imitate or share in, and they are the most real things. For Aristotle, form is the organization or essence of a particular thing, existing only in that thing (except god, and perhaps the intellect): the shape of the statue, the soul of the animal. Form is not a separate object but what makes this matter a thing of a certain kind; natural forms are “snub,” inseparable from their matter. Aristotle objects that separate Forms can’t explain change or motion; his forms work inside things as formal and final causes.'}]},

{id:'cause',t:'Four ways to answer “why?”',src:'Physics II.3, II.7–8',goal:'By the end you can name the four causes with examples and explain why nature acts for an end.',steps:[
{k:'say',t:`Point at a bronze statue of Athena and ask “<b>why</b> is this the way it is?” or “<b>what is responsible</b> for it?” There are four different correct answers. First, without the terms:`},
{k:'sort',q:'Which kind of answer is each one?',b:['What it’s made of','What it is (its shape, its definition)','What started it','What it’s for'],items:[
['“Because it’s bronze.”',0,'Its stuff.'],
['“Because it has the figure of Athena.”',1,'What makes it this statue and not another.'],
['“Because a sculptor made it.”',2,'The source of the change.'],
['“To honor the goddess in her temple.”',3,'Its purpose.']]},
{k:'say',t:`Those are Aristotle’s four causes. “Cause” (<i>aitia</i>) means <b>“what is responsible for,”</b> or what answers “why?”, not only “what pushed it.”`+FIG.statue},
{k:'name',term:'The four causes',def:'<b>Material</b>: that out of which (bronze). <b>Formal</b>: the form, “the account of what it is to be” (the shape). <b>Efficient</b> (moving): the source of the change (the sculptor). <b>Final</b>: the end, “that for the sake of which” (to honor the goddess).',plain:'made of · what it is · what started it · what it’s for.'},
{k:'sort',q:'Aristotle’s own examples (Physics II.3). Which cause?',b:['Material','Formal','Efficient','Final'],items:[
['the father, of the child',2,'The source of the change.'],
['the letters, of a syllable',0,'What the syllable is made of.'],
['the ratio 2:1, of the octave',1,'What makes the octave an octave.'],
['health, of walking',3,'Why walk? To be healthy.'],
['the adviser, of an action',2,'The source of the decision.'],
['bricks and timber, of a house',0,'Its stuff.'],
['sheltering people and goods, of a house',3,'What a house is for.'],
['the house-builder, of a house',2,'Really the art of building in him, Aristotle adds.']]},
{k:'ask',q:'Take a human being. Matter: flesh and bones. Form: the soul, being a rational animal. Efficient cause: the father. Final cause: what the child grows into, a mature human. Notice anything?',o:[
['Form, efficient cause and final cause are all “human”: they coincide',1,'Yes (II.7): “a human begets a human.” In nature, the form, the source of motion and the goal are often one and the same.'],
['All four are different things',0,'Look again: the form is “human,” the parent who starts it is a human, and the goal is a mature human.']]},
{k:'say',t:`Now the big question: does nature act <b>for a purpose</b>, without anyone planning it? An objector (II.8): rain doesn’t fall <i>in order to</i> grow corn; water rises, cools and falls, of necessity. Maybe teeth are the same: sharp front teeth just happened to grow, and animals that had them survived by chance.`},
{k:'ask',q:'Aristotle’s reply?',o:[
['Chance explains rare things. But teeth come out this way always or for the most part, and what happens always or for the most part is not chance. So it is for an end',1,'That is his argument. Chance events are the exceptions. Regular, useful outcomes point to an end.'],
['A god designed the teeth',0,'Aristotle doesn’t appeal to a designer here. Nature itself acts for ends.']]},
{k:'ask',q:'Doesn’t acting for an end require thinking or planning?',o:[
['No. Swallows build nests and spiders spin webs for an end without deliberating. Even craft doesn’t deliberate',1,'Right: “if the art of ship-building were in the wood, it would produce the ship by nature” (II.8).'],
['Yes, so only humans act for ends',0,'Aristotle says no: plants put down roots for the sake of nourishment and grow leaves to protect their fruit, with no thought at all.']]},
{k:'type',exam:1,q:'Exam version: what are the four causes, how do they relate, and does nature have a purpose?',m:'Material (that out of which: bronze), formal (the form or account of what it is: the shape), efficient (the source of change: the sculptor, the father), final (that for the sake of which: health, of walking). In natural things the formal, efficient and final causes often coincide: a human begets a human, and the form is also the goal of growth. Nature, an inner source of change and rest, is more form than matter, and it acts for an end: against the view that outcomes like teeth arise by necessity and chance, Aristotle argues that what happens always or for the most part can’t be chance, and purposive activity doesn’t require deliberation (swallows, spiders, roots).'}]},

{id:'pot',t:'Being able vs actually doing',src:'De Anima II.1, II.5',goal:'By the end you can explain potentiality and actuality, and first vs second actuality.',steps:[
{k:'say',t:`Three people and the Greek language:`+FIG.greek},
{k:'ask',q:'Which two are most alike?',o:[
['Maria and Nikos: neither is speaking Greek now',0,'True, but Nikos <b>has</b> Greek and Maria doesn’t. Nikos could start reading this second; Maria would need years.'],
['Nikos and Eleni: both actually know Greek. One is using it, one isn’t',1,'Yes. That is the key split: having a capacity vs using it.']]},
{k:'sort',q:'Which stage is each at?',b:['Could come to have it','Has it, not using it','Using it right now'],items:[
['a child who could someday learn geometry',0,'Pure capability: nothing developed yet.'],
['a geometer asleep',1,'She has the knowledge, switched off.'],
['a geometer proving a theorem',2,'Knowledge in use.'],
['a healthy eye in a dark room',1,'It has sight but isn’t seeing.'],
['an eye looking at a sunset',2,'Seeing, now.'],
['a lump of bronze (with respect to being a statue)',0,'It could become a statue.'],
['an acorn (with respect to being an oak)',0,'Could become one.']]},
{k:'name',term:'Potentiality and actuality',def:'<b>Potentiality</b> (<i>dunamis</i>): being able to be or do something. <b>Actuality</b> (<i>energeia, entelecheia</i>): actually being or doing it. Two levels of actuality: <b>first actuality</b> = having the capacity (Nikos) and <b>second actuality</b> = using it (Eleni).',plain:'potentiality = “able to”; first actuality = “has it”; second actuality = “doing it.”'},
{k:'ask',q:'Aristotle defines the soul as the FIRST actuality of a living body. Who is the soul like?',o:[
['Nikos, who knows Greek but is asleep',1,'Right. A sleeping animal is still alive. Being alive is like knowing Greek: a capacity you have even when you are not using it. Seeing and thinking are like reading.'],
['Eleni, who is reading',0,'If the soul were second actuality, you would stop being alive whenever you stopped actively doing something, for example in dreamless sleep.']]},
{k:'ask',q:'When a geometer goes from asleep to proving, is anything destroyed, the way the lump’s shapelessness was?',o:[
['No. The capacity is fulfilled, not replaced. It is a development of what she already is',1,'Yes (II.5). That is why Aristotle says perceiving and thinking are a special kind of change, more like a thing coming into its own.'],
['Yes. Her ignorance is destroyed',0,'She already knew geometry while asleep. Using knowledge doesn’t destroy anything; learning it in the first place did.']]},
{k:'type',exam:1,q:'Exam version: explain potentiality and actuality with the knower example, and say what role they play in perception and in the soul–body relation.',m:'A potentiality is a capacity; an actuality is its realization. A child is potentially a knower (first potentiality); someone who has learned Greek but is not using it is in first actuality; someone using it is in second actuality. The soul is the first actuality of a natural body with organs: the body’s capacities for life, which it has even asleep, while living activities like seeing are second actualities. In perception, the sense is potentially like its object and becomes actually like it when it perceives: its capacity is fulfilled, not destroyed (II.5), as it takes on the form without the matter.'}]},

{id:'soul',t:'What makes a living thing alive?',src:'De Anima II.1–3, II.12, III.4–5',goal:'By the end you can define the soul, explain the wax, the axe and the eye, the three kinds of soul, perception, and why intellect is the exception.',steps:[
{k:'say',t:`A dog dies. One second later the body has the same flesh, bones and blood. Yet it is no longer a dog in the full sense.`},
{k:'ask',q:'What is gone?',o:[
['A ghostly substance left the body',0,'That is close to Plato’s Phaedo: the soul as a separate thing that leaves. Aristotle asks a different question.'],
['The body’s capacities to eat, grow, perceive and move: its organization as a living thing',1,'Yes. The matter is still there. What is gone is the form, the organization that made it alive.']]},
{k:'name',term:'Soul (psuchē)',def:'“The <b>first actuality</b> of a natural body that has organs,” or that potentially has life (II.1, 412a27–b6). The soul is the <b>form of the living body</b>: its organized capacities for life.',plain:'soul = “what the living body can do, its life-organization.”'},
{k:'ask',q:'Is the soul one thing with the body, or two things joined together?',o:[
['Two things joined together',0,'That is Plato’s picture (and later Descartes’). Aristotle thinks the question itself is confused.'],
['The question is like asking whether wax and its shape are one: the shape is just the wax’s form',1,'“We should no more ask whether soul and body are one than whether the wax and its shape are one” (412b6–7).']]},
{k:'ask',q:'If an axe were a natural, living body, what would its soul be?',o:[
['Its being able to cut: what makes it an axe',1,'Right. Take that away and it would be an axe only in name.'],
['The iron',0,'That is its matter.']]},
{k:'ask',q:'A painted eye, or the eye of a corpse: is it an eye?',o:[
['Only in name (homonymously). It can’t see, and seeing is what an eye is',1,'Yes. “If the eye were an animal, sight would be its soul.” A body without its soul is a body only in name.'],
['Yes, it has all the parts',0,'All the matter is there, but not the form. Aristotle says it is an eye only homonymously, like a stone eye.']]},
{k:'ask',q:'So can the soul exist without the body?',o:[
['Not as a whole. The form of a body can’t exist without it, any more than the shape of the wax can float away',1,'Right: “the soul is not separable from the body.” With one possible exception, coming up: intellect.'],
['Yes, it survives death',0,'That is the Phaedo. For Aristotle, the soul is the body’s form, so in general it goes when the body goes.']]},
{k:'say',t:`Different living things have different capacities, so different kinds of soul:`+FIG.souls},
{k:'sort',q:'Which soul does each capacity belong to?',b:['Nutritive (all living things)','Perceptive (animals)','Rational (humans)'],items:[
['taking in nourishment',0,'Even plants do this.'],['reproducing',0,'Plants too.'],['growing and decaying',0,'All living things.'],
['touch',1,'Every animal has at least touch.'],['desire, pleasure and pain',1,'Where there is perception there is pleasure and pain, and so desire.'],
['moving from place to place',1,'Animals, though not all of them.'],['imagination (phantasia)',1,'Animals have images; Aristotle connects it to perception.'],
['thinking and understanding',2,'Only humans.'],['deliberating',2,'Only humans.']]},
{k:'ask',q:'When you see a gold ring, does gold go into your eye?',o:[
['No. The eye takes on the form (the color, the look) without the matter, as wax takes the ring’s impression without the gold',1,'II.12: perception receives “the form without the matter, as wax receives the impression of the signet ring without the iron or gold.”'],
['A tiny amount does',0,'No matter is transferred. That is the point of the wax image.']]},
{k:'ask',q:'An eye sees only colors; an ear hears only sounds. Each sense has an organ suited to a limited range. But the mind can think about anything. What follows, for Aristotle?',o:[
['The intellect can’t have a bodily organ or be mixed with the body, since a nature of its own would block it from receiving every form',1,'III.4: intellect is “unmixed,” with no organ; it is “the place of forms,” potentially all things.'],
['The intellect is just a better eye',0,'An organ with a nature of its own would limit what it could take in. Since intellect can take in everything, it must have no bodily nature.']]},
{k:'name',term:'The active (productive) intellect',def:'In III.5 one aspect of intellect is like <b>light</b>: it makes things actually intelligible, as light makes colors actually visible. This intellect is “<b>separable, unaffected, unmixed</b>… <b>immortal and eternal</b>.”',plain:'the one possible exception to “the soul dies with the body.” Link: NE X (contemplation is godlike) and Metaphysics XII (god is thought).'},
{k:'type',exam:1,q:'Exam version: explain Aristotle’s account of the soul and its relation to the body, using the wax and the axe, the three kinds of soul, and the intellect.',m:'The soul is the first actuality of a natural body with organs: the form of the living body, its organized capacities for life. So we should no more ask whether soul and body are one than whether wax and its shape are one; if an axe were a natural body, its ability to cut would be its soul, and a dead or painted eye is an eye only in name. The soul is therefore not separable from the body. There are three kinds: nutritive (all living things), perceptive (animals) and rational (humans), each higher one containing the lower. Perception takes on the form without the matter, like wax and a signet ring. But intellect, which can receive all forms, has no organ and is unmixed (III.4), and the active intellect is separable, immortal and eternal (III.5): the one possible exception to hylomorphism.'}]},

{id:'know',t:'How do we come to know?',src:'Metaphysics I.1–2',goal:'By the end you can lay out the ladder from perception to wisdom and say what wisdom is.',steps:[
{k:'say',t:`The <i>Metaphysics</i> opens: “<b>All human beings by nature desire to know.</b>” The evidence: we love our senses for their own sake, even when they are of no use, and sight most of all, since it shows us the most differences between things.`},
{k:'say',t:`Knowledge builds up in stages:`+FIG.know},
{k:'sort',q:'Which stage is each one?',b:['Perception','Memory','Experience','Art / science','Wisdom'],items:[
['seeing that this fire is hot',0,'A single perception.'],
['having been burned by fire many times, and remembering it',1,'Many perceptions retained.'],
['knowing that this remedy helped Callias when he was sick, and Socrates, and many others',2,'Experience: knowing THAT, case by case.'],
['knowing WHY: this remedy helps everyone of this type with this fever',3,'Art grasps the universal and the cause.'],
['knowing the first causes and principles of everything',4,'Wisdom (sophia).']]},
{k:'ask',q:'Who is wiser: an experienced healer who knows THAT a remedy works, or a doctor who knows WHY?',o:[
['The doctor who knows why',1,'Yes: art knows causes, and so can teach. That is why master craftsmen are wiser than manual workers, who act from habit. Though Aristotle grants that in practice experience may do better, since treatment is of individuals.'],
['The experienced healer',0,'She may succeed in practice, but she can’t say why it works or teach it. Aristotle ranks knowing the cause as wiser.']]},
{k:'ask',q:'Why did people begin to philosophize?',o:[
['Out of wonder: first at obvious puzzles, then at bigger ones like the moon, the sun, the stars and the origin of everything',1,'Yes, and only once the necessities of life were met: the mathematical arts began in Egypt, where the priests had leisure.'],
['To get rich',0,'Aristotle says the opposite: this knowledge is sought for its own sake, not for any use.']]},
{k:'name',term:'Wisdom (sophia)',def:'Knowledge of the <b>first causes and principles</b>. It is the most universal, the most exact and the hardest knowledge, sought <b>for its own sake</b>, and it is the most <b>divine</b>: it is about god, and it is the knowledge god would have.',plain:'wisdom = “knowing the first why of everything.” It leads to Metaphysics XII.'},
{k:'type',exam:1,q:'Exam version: explain Aristotle’s account of how we get knowledge, and what wisdom is, at the start of the Metaphysics.',m:'All humans by nature desire to know, as shown by our delight in the senses, especially sight. Knowledge develops from perception to memory to experience (knowing that something worked in individual cases) to art and science (knowing the universal and the cause, the why, which can be taught). Those with art are wiser than those with mere experience, since they know causes. Wisdom is knowledge of the first causes and principles: the most universal, exact and divine knowledge, pursued for its own sake out of wonder, once necessities are met.'}]},

{id:'god',t:'What keeps everything moving?',src:'Metaphysics XII.6–9',goal:'By the end you can explain the unmoved mover argument, how it causes motion, what it thinks, and how it ties the system together.',steps:[
{k:'say',t:`Everything so far fits on one line, from pure potential to pure actuality:`+FIG.spectrum+`Something stands at the far right end. Let’s find it.`},
{k:'ask',q:'Aristotle thinks the world never began. Can there be a first moment of time?',o:[
['No: “before the first moment” would itself be a time',1,'Right. Time is the measure of motion, so if time is eternal, motion is too.'],
['Yes, the Big Bang',0,'Not for Aristotle. Asking “what came before?” already assumes a before, so time and motion must always have been.']]},
{k:'ask',q:'Something must keep motion going forever. Could it be something that is merely ABLE to cause motion?',o:[
['No. Something merely able to might not do it. Eternal motion needs something that is always actually active',1,'Yes: there must be a principle “whose very substance is actuality” (XII.6). A jab at Plato’s Forms, which only sit there.'],
['Yes, if it is very powerful',0,'Power that might not be used guarantees nothing. To guarantee eternal motion, it has to be activity, all the time.']]},
{k:'ask',q:'Then does it have matter?',o:[
['No. Matter is potential, and it has no unrealized potential',1,'So it is pure form, pure actuality, with no matter: the far right end of the line.'],
['Yes, a very fine matter',0,'Any matter means some potential, and so the possibility of change. This being has none.']]},
{k:'ask',q:'How can something that doesn’t move make things move?',o:[
['By pushing them',0,'Pushing requires moving, or at least touching. This being does neither.'],
['The way a beloved moves a lover: by being a goal',1,'“The object of desire and the object of thought move without being moved.” It “moves as being loved” (1072b3): a <b>final cause</b>, not an efficient one.']]},
{k:'ask',q:'What does it move first?',o:[
['The outermost heaven, the sphere of the fixed stars, in an eternal circle',1,'Circular motion is the closest a body can come to unchanging activity. Everything else depends on the heavens’ motion: “on such a principle depend the heavens and nature.”'],
['Each human soul directly',0,'It moves the first heaven; the rest of nature depends on that motion.']]},
{k:'ask',q:'What is its life? What does it do?',o:[
['It thinks, the best activity there is, and thinks only itself',1,'Thinking about anything lesser would be a change for the worse, and would make its worth depend on its object. So it is “thought thinking thought” (XII.9), “always in that good state in which we are sometimes.”'],
['It watches over the world',0,'Watching the world would mean thinking about lesser, changing things. It thinks only the best object: itself.']]},
{k:'name',term:'The unmoved mover',def:'An eternal substance whose very being is <b>actuality</b>, <b>without matter</b>, which moves the first heaven <b>as an object of love</b> (a final cause), and whose life is <b>thought thinking itself</b>.',plain:'unmoved mover = “pure activity that moves everything by being loved.”'},
{k:'ask',q:'Is it a creator, or does it care about us?',o:[
['Neither: the world is eternal, and it thinks only itself',1,'This is the big contrast with Aquinas, whose first way uses the same argument structure but ends at a creator who knows and governs the world.'],
['Both: it made the world and loves it',0,'That is the Christian God. Aristotle’s god is loved, not loving, and it creates nothing.']]},
{k:'ask',q:'Tie it together: how do the unmoved mover, the active intellect (DA III.5) and happiness (NE X) connect?',o:[
['God is pure thought; intellect is the godlike, possibly separable part of us; so the happiest life is contemplation, living god’s life as far as we can',1,'Yes. NE X: we should “make ourselves immortal as far as we can” by living by the intellect, the most divine thing in us.'],
['They don’t connect: one is physics, one is ethics',0,'They are one picture: thinking is the highest activity in god, in the soul and in the good life.']]},
{k:'type',exam:1,q:'Exam version: how does the argument for the unmoved mover work (XII.6–7), and what role does god play in the universe?',m:'Motion and time are eternal, since there can’t be a first change or a time before time. So there must be an eternal substance causing that motion, and it can’t merely be able to cause it, or the motion might stop: its very substance must be actuality, and so it must be without matter. It moves without being moved, as an object of desire and thought: it moves as being loved, a final cause that the first heaven imitates in eternal circular motion, and on such a principle depend the heavens and nature. Its life is thinking, the best activity; since thinking anything lesser would degrade it, it thinks itself, “thought thinking thought.” Its role is to be the ultimate final cause of all motion, not a creator or providential ruler. It also grounds NE X: contemplation is godlike, and the intellect is the divine element in us.'}]},

{id:'exam',t:'Put it all together',src:'Study guide questions',goal:'Answer the study guide’s own Aristotle questions from memory. Claude checks each one like your professor would.',steps:[
{k:'type',exam:1,q:'What is a “substance” for Aristotle (Categories), and what role do substances play in his system?',m:'In the Categories, a primary substance is an individual (this man, this horse), neither said of nor in a subject; secondary substances are its species and genus, said of but not in it. All other things are either said of primary substances or in them, so substances are the basic beings: if they didn’t exist, nothing else would. Substance alone can receive contraries while remaining numerically one; it has no contrary and doesn’t admit of more and less. Later, in the Physics and De Anima, the individual substance is analyzed as matter plus form.'},
{k:'type',exam:1,q:'What is the difference between “said of” and “in”?',m:'Said of a subject: X tells you what the subject is, and both X’s name and its definition apply to it (man is said of Socrates; Socrates is a rational animal). In a subject: X is present in it, not as a part, and can’t exist apart from it (this paleness in a body), and the subject takes its name but not its definition (Socrates is called pale but is not a color). The two tests give four classes: said of, not in (species, genus); in, not said of (particular features); both (knowledge, in the soul, said of grammar); neither (individuals).'},
{k:'type',exam:1,q:'Why does change always require something that remains? Answer with Physics I.',m:'Every change involves a subject that persists, a privation it starts with, and a form it acquires (the unmusical man becomes musical; bronze becomes a statue). If nothing remained, nothing would have changed: one thing would vanish and another arise from nothing, which Parmenides rightly says is impossible. Aristotle’s solution: things come to be from a subject that is, and from what is not only incidentally, the privation. This holds even for substances, which come to be from matter taking on a form.'},
{k:'type',exam:1,q:'What is the relationship between Aristotle’s form and Plato’s Forms?',m:'Plato’s Forms are separate, eternal paradigms that particulars share in. Aristotle’s form is the organization or essence of a particular thing, existing only in it (except god and perhaps the active intellect): the shape of the statue, the soul of an animal. Natural forms are inseparable from their matter, like snubness from a nose. Aristotle criticizes separate Forms as unable to explain change; his forms work within things as formal and final causes.'},
{k:'type',exam:1,q:'What are the four causes, and does nature have a purpose?',m:'Material (bronze), formal (the shape or account of what it is), efficient (the sculptor, the father), final (that for the sake of which: health, of walking). In natural things, form, mover and end often coincide: a human begets a human. Nature, an inner source of change and rest, is more form than matter and acts for an end: what happens always or for the most part, like teeth growing suited to their use, can’t be chance, and purposive activity needs no deliberation (swallows, spiders, roots).'},
{k:'type',exam:1,q:'Give Aristotle’s account of the soul and its relation to the body, and explain how hylomorphism figures in it.',m:'The soul is the first actuality of a natural body with organs: its form, its organized capacities for life. Body is matter, soul is form, so asking whether they are one is like asking whether wax and its shape are one. If an axe were a natural body, cutting would be its soul; a dead eye is an eye only in name. So the soul is not separable from the body, with the possible exception of intellect. There are nutritive, perceptive and rational souls, each containing the lower.'},
{k:'type',exam:1,q:'What is the difference between potentiality and actuality, and what role do they play in perception and in the soul–body relation?',m:'Potentiality is capacity; actuality its realization, at two levels: having a capacity (first actuality: the sleeping knower) and using it (second actuality: the knower thinking). The soul is the body’s first actuality: a living thing keeps its soul when asleep. Perceiving is a sense going from potentially to actually like its object, receiving the form without the matter like wax and a signet ring, a fulfillment rather than a destruction (II.5).'},
{k:'type',exam:1,q:'Explain Aristotle’s account of intellect and how it relates to his account of the soul and the body.',m:'Since intellect can think all things, it can have no nature of its own besides being able to receive forms: it is unmixed with the body and has no organ (unlike the senses), the “place of forms” (III.4). In III.5, a productive intellect, like light, makes things actually intelligible; it is separable, unaffected, unmixed, immortal and eternal. This stands in tension with the general hylomorphic view that the soul is the inseparable form of the body: intellect is the one part that may be separable.'},
{k:'type',exam:1,q:'How does the argument for the unmoved mover work, and how does it connect to the De Anima’s intellect and NE X’s happiness?',m:'Motion and time are eternal, so there must be an eternal substance causing motion, whose substance is actuality (merely being able to would not guarantee eternal motion), and so is without matter. It moves without being moved, as an object of love and thought, a final cause; the first heaven imitates it with eternal circular motion. Its life is thought, and it thinks itself: thought thinking thought. Connections: god is pure intellect in activity; the intellect is the divine, possibly separable part of us (DA III.5); so the happiest human life is contemplation, god’s activity, which we can share only intermittently (NE X).'}]}
];
