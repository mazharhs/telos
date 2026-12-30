/* Ten feelings. n name, m how the ink moves, l one line on what it is like, r four replies: [thinker, ism, the thought in that thinker's spirit, one small thing to do], g a gentle last word for the heavy ones */
const FEEL=[
{n:'Angry',m:'burst',l:'It wants to go everywhere at once.',r:[
['seneca','stoicism','Delay is the best remedy. Whatever you need to say will still be true in the morning, and you will say it better.','Wait one hour before you reply.'],
['thich','buddhism','Treat it like a crying child. Do not scold it. Hold it, breathe with it, and it will show you what hurt.','Take ten slow breaths and name the hurt under it.'],
['king','nonviolence','If a wrong was done, something in you is right. Keep the fire, let go of the wish to wound, and it becomes strength.','Write down the change you want, and leave the person out of it.'],
['rumi','sufism','What rubs against you may also be polishing you. How will the mirror ever shine without a little friction?','Ask what this moment could be smoothing in you.']]},
{n:'Anxious',m:'jitter',l:'It keeps running ahead to days that have not come.',r:[
['epictetus','stoicism','Some things are up to you and some are not. Peace begins when you stop mixing the two piles.','Make both lists. Work only on the first.'],
['ghazali','islam','Do what your hands can do, then rest in God as a child rests in its mother\'s arms.','Do the one thing you can do today, then put it down.'],
['dogen','zen','There is only this task and this breath. Give yourself to it completely and tomorrow can wait its turn.','Wash one cup with your full attention.'],
['kierkegaard','existentialism','This dizziness is what freedom feels like. It comes because more than one road is open to you.','Choose the smallest next step and take it.']]},
{n:'Lonely',m:'far',l:'One drop, and a great deal of dark around it.',r:[
['tutu','ubuntu','You were made for togetherness. Missing people is not a weakness in you. It is what being human feels like.','Message one person, with no reason given.'],
['buber','judaism','Real life happens in meeting. It does not need a crowd, only one person you turn to with your whole attention.','Ask someone a question and listen to all of the answer.'],
['thoreau','transcendental','Sit outside long enough and you find you had company all along: wind, birds, light on water.','Spend ten minutes outdoors without your phone.'],
['mirabai','bhakti','The one you long for is nearer than your own breath. Sing, and let the longing be the meeting.','Play the song that has always understood you.']],g:'If it has been this way for a while, let someone close to you know.'},
{n:'Grieving',m:'fall',l:'It is heavy, and it keeps falling.',r:[
['norinaga','shinto','To be moved by what passes is to be fully human. Do not argue yourself out of your tears.','Let yourself cry, or sit, for as long as it takes.'],
['augustine','christianity','What you love in God is not lost to you. It is kept.','Say one thing you are thankful for about them.'],
['confucius','confucian','Keep the small rites. They give love somewhere to go when it has lost its usual place.','Light a lamp, cook their dish, or say their name.'],
['tagore','humanism','Love leaves something in us that parting does not take. Carry it gently, and it will light the road.','Tell someone a story about them.']],g:'You do not have to carry this alone. Let someone sit with you.'},
{n:'Envious',m:'lean',l:'It keeps leaning over to look at someone else.',r:[
['aristotle','aristotelian','Let it show you what you admire. Then stop wishing for the prize and start practising the craft.','Practise that one thing for fifteen minutes.'],
['diogenes','cynicism','Walk through the market and count how many things you do not need. It is a very pleasant sort of wealth.','Name three things you already have enough of.'],
['nietzsche','existentialism','Look closely at what you envy. It may be a letter from the person you have not yet become.','Finish the sentence: what I really want is.'],
['vivekananda','vedanta','The same light shines in both of you. Their brightness takes nothing away from yours.','Congratulate them, and mean one word of it.']]},
{n:'Lost',m:'wander',l:'It turns one way, then another.',r:[
['frankl','existentialism','Perhaps it is not you who should ask what life means. Life is asking you, today, through what is in front of you.','Ask who or what needs you this week.'],
['laozi','taoism','Muddy water clears when it is left alone. You do not have to know the way tonight.','Do nothing about it until tomorrow.'],
['james','pragmatism','You will not think your way to certainty first. Act as though it matters, and see what the acting teaches you.','Try one option for a week, as an experiment.'],
['iqbal','islam','There are worlds beyond the stars. Your self is not something to find but something to raise, day by day.','Do one thing today that is slightly beyond you.']],g:'If the lost feeling is heavy or will not lift, talk it over with someone you trust.'},
{n:'Tired',m:'settle',l:'It has given everything it had.',r:[
['maimonides','judaism','Keeping the body well is part of serving God. Rest is a duty, not a reward you have to earn.','Go to bed one hour earlier tonight.'],
['zhuangzi','taoism','The crooked tree was no use to the carpenter, so it grew old and gave shade. Be of no use for an afternoon.','Leave one thing undone, on purpose.'],
['epicurus','epicurean','Very little is enough. Bread, water, a friend at the table: most of the rest is what is tiring you.','Cancel one thing that you agreed to out of habit.'],
['russell','humanism','We make too much of work. A good life needs idle hours, and much of what is lovely was thought of in them.','Take half an hour that produces nothing.']],g:'If rest does not help for weeks, tell a doctor or someone close.'},
{n:'Guilty',m:'loop',l:'It goes round, and comes back to the same place.',r:[
['confucius','confucian','Everyone makes mistakes. The only one worth worrying about is the one you see and do not mend.','Mend the part that can be mended.'],
['arendt','humanism','We cannot undo what we did. Forgiving is how people let one another begin again, and that includes you.','Say sorry plainly, with no because.'],
['mahavira','jainism','I forgive all living beings, and may all living beings forgive me. Say it, and set the weight down.','Say those words tonight, slowly.'],
['augustine','christianity','You are more than the worst thing you did. Grace was looking for you before you turned round.','Tell the truth about it to God, or to a friend.']],g:'If it will not let you go, share it with someone you trust.'},
{n:'In love',m:'twine',l:'Two inks, and neither can say where it ends.',r:[
['plato','platonism','Beauty has opened a door. Love this one person well and you will start to love what is good everywhere.','Tell them what they have made you notice.'],
['rumi','sufism','Lovers do not finally meet somewhere. They were in each other all along.','Sit together for a while without talking.'],
['beauvoir','feminism','Real love is two freedoms who recognise each other. Neither one has to disappear.','Ask them about a dream that has nothing to do with you.'],
['tagore','humanism','Let your love surround them like sunlight, and leave them free inside it.','Give them an afternoon that is entirely their own.']]},
{n:'Joyful',m:'rise',l:'It goes up without being asked.',r:[
['spinoza','rationalism','Joy is the feeling of becoming more alive. Understand what caused it and you can find the way back.','Write down exactly what brought it.'],
['aristippus','hedonism','Here it is, now. Enjoy it fully and hold it lightly, and it will never own you.','Stop for one minute and just have it.'],
['kabir','bhakti','The guest you were waiting for is inside the house. Sing while you are awake!','Share it with the first person you see.'],
['camus','absurdism','Being happy needs no permission. The sun on the water is reason enough.','Go outside and let it be reason enough.']]}];
