// This file contains the complete data structure for the quiz.
// It serves as a local fallback if the Firestore database is empty.
// It's also a clear reference for the data structure you should create in Firestore.

export const quizData = {
  "quiz": {
    "quiz_id": "life_energy_assessment",
    "title": "Life Energy Assessment",
    "description": "Assess balance across 9 important life areas",
    "total_areas": 9,
    "questions_per_area": 5
  },

  "areas": [
    {"area_id": "physical_health", "name": "Physical Health", "order": 1, "quiz_id": "life_energy_assessment"},
    {"area_id": "career_business", "name": "Business / Career", "order": 2, "quiz_id": "life_energy_assessment"},
    {"area_id": "self_love", "name": "Self Love", "order": 3, "quiz_id": "life_energy_assessment"},
    {"area_id": "fun_recreation", "name": "Fun & Recreation", "order": 4, "quiz_id": "life_energy_assessment"},
    {"area_id": "relationships", "name": "Relationships", "order": 5, "quiz_id": "life_energy_assessment"},
    {"area_id": "personal_growth", "name": "Personal Growth", "order": 6, "quiz_id": "life_energy_assessment"},
    {"area_id": "home_environment", "name": "Home & Environment", "order": 7, "quiz_id": "life_energy_assessment"},
    {"area_id": "finances", "name": "Finances", "order": 8, "quiz_id": "life_energy_assessment"},
    {"area_id": "spirituality", "name": "Spirituality & Purpose", "order": 9, "quiz_id": "life_energy_assessment"}
  ],

  "questions": [
    {"question_id": "ph1", "area_id":"physical_health","order":1,"question_text":"I have consistent energy throughout the day", "quiz_id": "life_energy_assessment"},
    {"question_id": "ph2", "area_id":"physical_health","order":2,"question_text":"I move my body regularly through exercise or activity", "quiz_id": "life_energy_assessment"},
    {"question_id": "ph3", "area_id":"physical_health","order":3,"question_text":"I sleep well and wake up feeling rested", "quiz_id": "life_energy_assessment"},
    {"question_id": "ph4", "area_id":"physical_health","order":4,"question_text":"I eat in a way that supports my health", "quiz_id": "life_energy_assessment"},
    {"question_id": "ph5", "area_id":"physical_health","order":5,"question_text":"I take care of my body and overall health", "quiz_id": "life_energy_assessment"},

    {"question_id": "cb1", "area_id":"career_business","order":1,"question_text":"My work feels meaningful to me", "quiz_id": "life_energy_assessment"},
    {"question_id": "cb2", "area_id":"career_business","order":2,"question_text":"I feel motivated about my professional life", "quiz_id": "life_energy_assessment"},
    {"question_id": "cb3", "area_id":"career_business","order":3,"question_text":"I feel valued for my work", "quiz_id": "life_energy_assessment"},
    {"question_id": "cb4", "area_id":"career_business","order":4,"question_text":"My work environment supports my growth", "quiz_id": "life_energy_assessment"},
    {"question_id": "cb5", "area_id":"career_business","order":5,"question_text":"I feel optimistic about my career future", "quiz_id": "life_energy_assessment"},

    {"question_id": "sl1", "area_id":"self_love","order":1,"question_text":"I treat myself with kindness and compassion", "quiz_id": "life_energy_assessment"},
    {"question_id": "sl2", "area_id":"self_love","order":2,"question_text":"I speak positively about myself", "quiz_id": "life_energy_assessment"},
    {"question_id": "sl3", "area_id":"self_love","order":3,"question_text":"I set healthy boundaries with others", "quiz_id": "life_energy_assessment"},
    {"question_id": "sl4", "area_id":"self_love","order":4,"question_text":"I take time for self-care", "quiz_id": "life_energy_assessment"},
    {"question_id": "sl5", "area_id":"self_love","order":5,"question_text":"I forgive myself for past mistakes", "quiz_id": "life_energy_assessment"},

    {"question_id": "fr1", "area_id":"fun_recreation","order":1,"question_text":"I make time for activities that bring me joy", "quiz_id": "life_energy_assessment"},
    {"question_id": "fr2", "area_id":"fun_recreation","order":2,"question_text":"I allow myself to have fun without guilt", "quiz_id": "life_energy_assessment"},
    {"question_id": "fr3", "area_id":"fun_recreation","order":3,"question_text":"I pursue hobbies or creative interests", "quiz_id": "life_energy_assessment"},
    {"question_id": "fr4", "area_id":"fun_recreation","order":4,"question_text":"I feel relaxed when I take time off", "quiz_id": "life_energy_assessment"},
    {"question_id": "fr5", "area_id":"fun_recreation","order":5,"question_text":"I enjoy small everyday moments", "quiz_id": "life_energy_assessment"},

    {"question_id": "rs1", "area_id":"relationships","order":1,"question_text":"I feel supported by people in my life", "quiz_id": "life_energy_assessment"},
    {"question_id": "rs2", "area_id":"relationships","order":2,"question_text":"I communicate honestly with others", "quiz_id": "life_energy_assessment"},
    {"question_id": "rs3", "area_id":"relationships","order":3,"question_text":"I maintain healthy boundaries in relationships", "quiz_id": "life_energy_assessment"},
    {"question_id": "rs4", "area_id":"relationships","order":4,"question_text":"I feel connected to the people around me", "quiz_id": "life_energy_assessment"},
    {"question_id": "rs5", "area_id":"relationships","order":5,"question_text":"My relationships bring me joy and strength", "quiz_id": "life_energy_assessment"},

    {"question_id": "pg1", "area_id":"personal_growth","order":1,"question_text":"I actively learn new things", "quiz_id": "life_energy_assessment"},
    {"question_id": "pg2", "area_id":"personal_growth","order":2,"question_text":"I challenge myself to grow", "quiz_id": "life_energy_assessment"},
    {"question_id": "pg3", "area_id":"personal_growth","order":3,"question_text":"I reflect on my experiences to improve", "quiz_id": "life_energy_assessment"},
    {"question_id": "pg4", "area_id":"personal_growth","order":4,"question_text":"I invest time in personal development", "quiz_id": "life_energy_assessment"},
    {"question_id": "pg5", "area_id":"personal_growth","order":5,"question_text":"I feel I am evolving as a person", "quiz_id": "life_energy_assessment"},

    {"question_id": "he1", "area_id":"home_environment","order":1,"question_text":"My home environment feels peaceful", "quiz_id": "life_energy_assessment"},
    {"question_id": "he2", "area_id":"home_environment","order":2,"question_text":"My space supports my productivity", "quiz_id": "life_energy_assessment"},
    {"question_id": "he3", "area_id":"home_environment","order":3,"question_text":"My home feels comfortable and safe", "quiz_id": "life_energy_assessment"},
    {"question_id": "he4", "area_id":"home_environment","order":4,"question_text":"I keep my environment organized", "quiz_id": "life_energy_assessment"},
    {"question_id": "he5", "area_id":"home_environment","order":5,"question_text":"My surroundings positively influence my mood", "quiz_id": "life_energy_assessment"},

    {"question_id": "f1", "area_id":"finances","order":1,"question_text":"I feel in control of my finances", "quiz_id": "life_energy_assessment"},
    {"question_id": "f2", "area_id":"finances","order":2,"question_text":"I manage my spending wisely", "quiz_id": "life_energy_assessment"},
    {"question_id": "f3", "area_id":"finances","order":3,"question_text":"I save money regularly", "quiz_id": "life_energy_assessment"},
    {"question_id": "f4", "area_id":"finances","order":4,"question_text":"I feel confident about my financial future", "quiz_id": "life_energy_assessment"},
    {"question_id": "f5", "area_id":"finances","order":5,"question_text":"My financial habits support my goals", "quiz_id": "life_energy_assessment"},

    {"question_id": "sp1", "area_id":"spirituality","order":1,"question_text":"I feel connected to a deeper purpose", "quiz_id": "life_energy_assessment"},
    {"question_id": "sp2", "area_id":"spirituality","order":2,"question_text":"I take time for reflection or meditation", "quiz_id": "life_energy_assessment"},
    {"question_id": "sp3", "area_id":"spirituality","order":3,"question_text":"My daily life reflects my values", "quiz_id": "life_energy_assessment"},
    {"question_id": "sp4", "area_id":"spirituality","order":4,"question_text":"I feel a sense of meaning in life", "quiz_id": "life_energy_assessment"},
    {"question_id": "sp5", "area_id":"spirituality","order":5,"question_text":"I nurture my inner peace regularly", "quiz_id": "life_energy_assessment"}
  ],

  "tiers":[
    {"tier":"depleted", "min":0, "max":39, "description": "This area needs urgent attention and gentle care. Even the smallest step forward matters enormously.", "quiz_id": "life_energy_assessment"},
    {"tier":"needs_attention", "min":40, "max":59, "description": "Things are inconsistent here. Focused and intentional effort will start to shift momentum.", "quiz_id": "life_energy_assessment"},
    {"tier":"growing", "min":60, "max":79, "description": "You have a solid foundation. Deepening your consistency will carry you further.", "quiz_id": "life_energy_assessment"},
    {"tier":"thriving", "min":80, "max":100, "description": "You are flourishing in this area. Continue nurturing it and explore new ways to grow further.", "quiz_id": "life_energy_assessment"}
  ],

  "tips": [
    {"area_id":"physical_health","tier":"depleted","quiz_id":"life_energy_assessment","tips":["Start with a 10-minute walk each day to gently introduce movement.","Try to go to bed 15 minutes earlier than usual to improve sleep quality.","Add one extra serving of vegetables to your dinner plate.","Drink a glass of water first thing in the morning to hydrate your body.","Practice 5 minutes of gentle stretching before bed."]},
    {"area_id":"physical_health","tier":"needs_attention","quiz_id":"life_energy_assessment","tips":["Schedule two 20-minute workout sessions this week.","Create a relaxing bedtime routine, like reading a book or listening to calm music.","Swap one sugary snack for a piece of fruit or a handful of nuts.","Carry a water bottle with you to encourage regular hydration.","Incorporate mindfulness into one meal, focusing on the tastes and textures."]},
    {"area_id":"physical_health","tier":"growing","quiz_id":"life_energy_assessment","tips":["Try a new form of exercise to keep your routine interesting.","Aim for 7-8 hours of consistent sleep each night.","Experiment with a new healthy recipe once a week.","Limit processed foods and focus on whole, nutrient-dense ingredients.","Listen to your body's hunger and fullness cues."]},
    {"area_id":"physical_health","tier":"thriving","quiz_id":"life_energy_assessment","tips":["Challenge yourself with a new fitness goal, like a 5k or a dance class.","Optimize your sleep environment for deep, restorative rest.","Batch-prep healthy meals to make nutritious eating effortless.","Explore advanced nutrition concepts that align with your body's needs.","Share your healthy habits with a friend to inspire others."]},
    {"area_id":"career_business","tier":"depleted","quiz_id":"life_energy_assessment","tips":["Identify one small, manageable task you can complete to feel a sense of accomplishment.","Reflect on what aspects of your work you used to enjoy.","Update one section of your resume or professional profile.","Read an article or watch a short video related to your industry.","Jot down three skills you are proud of."]},
    {"area_id":"career_business","tier":"needs_attention","quiz_id":"life_energy_assessment","tips":["Set one clear, achievable goal for the next month.","Ask for feedback from a trusted colleague or mentor.","Dedicate 30 minutes a week to learning a new skill.","Organize your workspace to create a more focused environment.","Identify and minimize one time-wasting activity at work."]},
    {"area_id":"career_business","tier":"growing","quiz_id":"life_energy_assessment","tips":["Take on a challenging project that pushes you out of your comfort zone.","Network with one new person in your field this month.","Mentor a junior colleague to develop your leadership skills.","Negotiate for a resource or opportunity that would support your growth.","Celebrate a recent professional win, no matter how small."]},
    {"area_id":"career_business","tier":"thriving","quiz_id":"life_energy_assessment","tips":["Develop a long-term vision for your career path (e.g., 5-year plan).","Share your expertise by writing an article or giving a presentation.","Seek out leadership or public speaking opportunities.","Build strategic relationships that can lead to future collaborations.","Take a calculated risk to innovate in your role."]},
    {"area_id":"self_love","tier":"depleted","quiz_id":"life_energy_assessment","tips":["Write down one thing you like about yourself.","When you have a negative thought, gently challenge it with a neutral one.","Say 'no' to one small request that drains your energy.","Spend 5 minutes doing something just for you, like sipping tea quietly.","Place a hand on your heart and take three deep breaths."]},
    {"area_id":"self_love","tier":"needs_attention","quiz_id":"life_energy_assessment","tips":["Start a daily gratitude journal, listing three things you're thankful for.","Create a 'praise' folder for positive feedback you receive.","Schedule a 30-minute 'self-care' appointment with yourself this week.","Practice saying 'I need...' to communicate a boundary clearly.","Look in the mirror and give yourself one genuine compliment."]},
    {"area_id":"self_love","tier":"growing","quiz_id":"life_energy_assessment","tips":["Invest in a course or book that supports your personal growth.","Create a morning routine that starts your day with positive intention.","Regularly review and adjust your boundaries as needed.","Forgive yourself for a past mistake by writing a letter to yourself and then discarding it.","Plan a 'solo date' to enjoy your own company."]},
    {"area_id":"self_love","tier":"thriving","quiz_id":"life_energy_assessment","tips":["Become your own best advocate in your personal and professional life.","Confidently share your accomplishments with others.","Create a list of your non-negotiables for your well-being.","Mentor someone else on the importance of self-compassion.","Celebrate your unique qualities and embrace your authentic self."]},
    {"area_id":"fun_recreation","tier":"depleted","quiz_id":"life_energy_assessment","tips":["Listen to a favorite song that lifts your spirits.","Watch a short, funny video online.","Step outside for 5 minutes of fresh air.","Think about a hobby you once enjoyed, even if you don't do it now.","Allow yourself 10 minutes of guilt-free rest."]},
    {"area_id":"fun_recreation","tier":"needs_attention","quiz_id":"life_energy_assessment","tips":["Schedule one hour of 'playtime' this week for a fun activity.","Reconnect with a hobby you've neglected.","Make a list of simple things that make you smile.","Go for a walk without a destination in mind.","Try a new coffee shop or a different park."]},
    {"area_id":"fun_recreation","tier":"growing","quiz_id":"life_energy_assessment","tips":["Plan a day trip or a weekend getaway.","Join a club or group related to one of your interests.","Learn a new game or skill just for the fun of it.","Host a casual get-together with friends.","Disconnect from technology for an evening to be more present."]},
    {"area_id":"fun_recreation","tier":"thriving","quiz_id":"life_energy_assessment","tips":["Integrate spontaneity into your routine by leaving open slots in your schedule.","Create a 'fun fund' to save for bigger recreational goals.","Teach someone else one of your hobbies.","Prioritize laughter and joy as essential parts of your daily life.","Explore your creativity through art, music, or writing."]},
    {"area_id":"relationships","tier":"depleted","quiz_id":"life_energy_assessment","tips":["Send a simple 'thinking of you' text to a friend or family member.","Practice active listening in your next conversation.","Identify one relationship that feels draining and create some gentle distance.","Spend 10 minutes of quality, device-free time with a loved one.","Acknowledge one positive quality in someone you care about."]},
    {"area_id":"relationships","tier":"needs_attention","quiz_id":"life_energy_assessment","tips":["Schedule a coffee date or a phone call with a friend.","Express appreciation for someone in your life.","When setting a boundary, use 'I' statements to express your needs.","Ask open-ended questions to deepen your conversations.","Reflect on what you need from your relationships."]},
    {"area_id":"relationships","tier":"growing","quiz_id":"life_energy_assessment","tips":["Initiate a conversation about shared goals with a partner or friend.","Plan a shared activity or experience to create new memories.","Practice vulnerability by sharing a personal feeling or experience.","Offer support to a friend without them having to ask.","Apologize or forgive to resolve a lingering conflict."]},
    {"area_id":"relationships","tier":"thriving","quiz_id":"life_energy_assessment","tips":["Co-create traditions or rituals to strengthen your bonds.","Celebrate the successes of your loved ones as if they were your own.","Have regular check-ins to ensure mutual support and connection.","Surround yourself with people who uplift and inspire you.","Be a source of positivity and strength for others."]},
    {"area_id":"personal_growth","tier":"depleted","quiz_id":"life_energy_assessment","tips":["Read one chapter of a non-fiction book.","Listen to a 15-minute podcast on a new topic.","Write down one thing you'd like to learn more about.","Think about one piece of advice that has stuck with you.","Acknowledge one small step you've taken to improve yourself recently."]},
    {"area_id":"personal_growth","tier":"needs_attention","quiz_id":"life_energy_assessment","tips":["Dedicate 30 minutes per week to a learning activity.","Choose a skill you'd like to develop and find a beginner's tutorial.","Ask for feedback on how you can improve in one specific area.","Journal about a recent challenge and what you learned from it.","Step slightly out of your comfort zone once this week."]},
    {"area_id":"personal_growth","tier":"growing","quiz_id":"life_energy_assessment","tips":["Sign up for a workshop or online course.","Find a mentor or an accountability partner.","Read a book that challenges your perspective.","Set a 90-day goal for your personal development.","Practice applying a new skill in a real-world situation."]},
    {"area_id":"personal_growth","tier":"thriving","quiz_id":"life_energy_assessment","tips":["Seek out experiences that will fundamentally expand your worldview.","Create your own personal development plan with long-term goals.","Teach or mentor others to solidify your own knowledge.","Embrace failure as a critical part of the learning process.","Continuously seek out new challenges to stimulate your growth."]},
    {"area_id":"home_environment","tier":"depleted","quiz_id":"life_energy_assessment","tips":["Clear off one cluttered surface, like a tabletop or counter.","Open a window to let in fresh air for 10 minutes.","Make your bed every morning to start the day with an accomplishment.","Spend 5 minutes tidying up one small area.","Light a candle or use a diffuser with a calming scent."]},
    {"area_id":"home_environment","tier":"needs_attention","quiz_id":"life_energy_assessment","tips":["Dedicate 15 minutes to decluttering a single drawer or shelf.","Create a designated 'home' for items that are frequently misplaced.","Add a plant or some fresh flowers to your space.","Wipe down your kitchen counters and sink before bed.","Choose one area of your home to deep clean this month."]},
    {"area_id":"home_environment","tier":"growing","quiz_id":"life_energy_assessment","tips":["Organize a closet or a larger area of your home.","Personalize your space with photos or art that makes you happy.","Assess your lighting and make adjustments to create a better mood.","Create functional zones for different activities (work, relaxation).","Invest in a piece of furniture or decor that improves your space."]},
    {"area_id":"home_environment","tier":"thriving","quiz_id":"life_energy_assessment","tips":["Establish a weekly cleaning and organizing routine.","Regularly donate or discard items you no longer need.","Design your home to be a true sanctuary that reflects your personality.","Optimize your environment to support your health and wellness goals.","Create a space that you are proud to share with others."]},
    {"area_id":"finances","tier":"depleted","quiz_id":"life_energy_assessment","tips":["Look at your bank account balance to get a clear picture.","Track your spending for three days to see where your money goes.","Identify one small, unnecessary expense you can cut.","Create a simple list of your monthly bills.","Read one article about basic budgeting."]},
    {"area_id":"finances","tier":"needs_attention","quiz_id":"life_energy_assessment","tips":["Create a basic monthly budget.","Set up an automatic transfer to a savings account, even if it's small.","Review your subscriptions and cancel any you don't use.","Set one small financial goal, like saving $100.","Use a budgeting app to monitor your spending."]},
    {"area_id":"finances","tier":"growing","quiz_id":"life_energy_assessment","tips":["Increase your savings rate or retirement contributions.","Explore different investment options.","Create a plan to pay off a debt.","Build an emergency fund that covers 3-6 months of expenses.","Have a conversation about financial goals with a partner, if applicable."]},
    {"area_id":"finances","tier":"thriving","quiz_id":"life_energy_assessment","tips":["Develop a long-term wealth-building strategy.","Automate your savings and investments as much as possible.","Review your financial plan and goals annually.","Consider meeting with a financial advisor to optimize your strategy.","Use your financial resources to support your values and life goals."]},
    {"area_id":"spirituality","tier":"depleted","quiz_id":"life_energy_assessment","tips":["Spend 5 minutes in nature, simply observing your surroundings.","Take three deep, mindful breaths.","Write down one thing you are grateful for.","Listen to a piece of music that moves you, without distractions.","Think about one value that is important to you."]},
    {"area_id":"spirituality","tier":"needs_attention","quiz_id":"life_energy_assessment","tips":["Try a 5-minute guided meditation using an app.","Start a gratitude journal, writing down 3 things each day.","Spend some time in silence each day, away from screens.","Read a quote or a short passage that inspires you.","Define what 'purpose' means to you in a single sentence."]},
    {"area_id":"spirituality","tier":"growing","quiz_id":"life_energy_assessment","tips":["Establish a regular meditation or reflection practice.","Engage in activities that align with your core values.","Connect with a community or group that shares your spiritual interests.","Read a book on philosophy or spirituality.","Volunteer for a cause you believe in."]},
    {"area_id":"spirituality","tier":"thriving","quiz_id":"life_energy_assessment","tips":["Integrate mindfulness into your daily activities.","Live a life that is a true expression of your deepest values and purpose.","Mentor or guide others on their spiritual journey.","Practice deep gratitude for all aspects of your life.","Feel a consistent and strong connection to a sense of meaning."]}
  ]
}
