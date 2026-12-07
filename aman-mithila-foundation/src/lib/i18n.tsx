"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type SiteLanguage = "en" | "hi" | "mai";

const hindiTranslations: Record<string, string> = {
  Home: "होम",
  "Who We Are": "हम कौन हैं",
  "What We Do": "हम क्या करते हैं",
  "Our Story": "हमारी कहानी",
  "Vision & Mission": "दृष्टि और मिशन",
  "Our Leadership": "हमारा नेतृत्व",
  Healthcare: "स्वास्थ्य सेवा",
  Education: "शिक्षा",
  "Child Welfare": "बाल कल्याण",
  "Women's Welfare": "महिला कल्याण",
  "Social Services": "सामाजिक सेवाएँ",
  Programmes: "कार्यक्रम",
  Resources: "संसाधन",
  "Mithila Heritage": "मिथिला विरासत",
  "Blog & News": "ब्लॉग और समाचार",
  Gallery: "गैलरी",
  "Get Involved": "हमसे जुड़ें",
  Volunteer: "स्वयंसेवा",
  Partnerships: "साझेदारियाँ",
  Contact: "संपर्क",
  Donate: "दान करें",
  English: "अंग्रेज़ी",
  Hindi: "हिन्दी",
  "Switch language to English": "भाषा अंग्रेज़ी करें",
  "Switch language to Hindi": "भाषा हिन्दी करें",
  "Switch language to Maithili": "भाषा मैथिली करें",
  "Website language": "वेबसाइट की भाषा",
  "Choose your language": "अपनी भाषा चुनें",
  "Main navigation": "मुख्य नेविगेशन",
  Toggle: "टॉगल करें",
  submenu: "उप-मेन्यू",
  "Open navigation": "नेविगेशन खोलें",
  "Close navigation": "नेविगेशन बंद करें",
  "Aman Mithila Seva Foundation home": "अमन मिथिला सेवा फाउंडेशन का होम पेज",
  "Working towards a more inclusive society through initiatives focused on healthcare, education, child welfare, women's welfare and social development.":
    "स्वास्थ्य सेवा, शिक्षा, बाल कल्याण, महिला कल्याण और सामाजिक विकास से जुड़ी पहलों के माध्यम से अधिक समावेशी समाज बनाने की दिशा में प्रयासरत।",
  "Contact Us": "संपर्क करें",
  "Contact the foundation": "फाउंडेशन से संपर्क करें",
  "Contact details": "संपर्क विवरण",
  "Impact & Gallery": "प्रभाव और गैलरी",
  "Explore What We Do": "हमारे कार्य देखें",
  "Explore Education": "शिक्षा के बारे में जानें",
  "Discover Our Heritage": "हमारी विरासत जानें",
  "A journey of care, dignity and service": "सेवा, गरिमा और संवेदना का सफ़र",
  "EDUCATION & OPPORTUNITY": "शिक्षा और अवसर",
  "COMMUNITY WELFARE": "सामुदायिक कल्याण",
  "MITHILA HERITAGE": "मिथिला की विरासत",
  "Creating hope, empowering lives.": "आशा जगाएँ, जीवन सशक्त बनाएँ।",
  "Building stronger communities through compassion, meaningful initiatives and opportunities for a better tomorrow.":
    "संवेदना, सार्थक पहलों और अवसरों के माध्यम से मजबूत समुदाय और बेहतर भविष्य बनाने की दिशा में प्रयास।",
  "Every child deserves a brighter future.": "हर बच्चे का भविष्य उज्ज्वल हो।",
  "Supporting educational opportunities, learning resources and the development of young minds.":
    "शिक्षा के अवसरों, सीखने के संसाधनों और बच्चों के विकास को बढ़ावा देना।",
  "Stronger communities begin together.": "मिलकर बनते हैं मजबूत समुदाय।",
  "Working towards inclusive communities through care, participation and meaningful social support.":
    "देखभाल, सहभागिता और सार्थक सामाजिक सहयोग से समावेशी समुदाय बनाने की दिशा में प्रयास।",
  "Preserving our roots, inspiring tomorrow.": "जड़ों को सँजोएँ, भविष्य को प्रेरित करें।",
  "Recognising the importance of preserving and promoting the language, art, culture and heritage of Mithila.":
    "मिथिला की भाषा, कला, संस्कृति और विरासत के संरक्षण एवं प्रोत्साहन के महत्व को पहचानना।",
  "A purpose that": "एक उद्देश्य जो",
  "begins with people.": "लोगों से शुरू होता है।",
  "A society grows stronger when every individual has the opportunity to learn, develop and live with dignity.":
    "समाज तब मजबूत होता है जब हर व्यक्ति को सीखने, आगे बढ़ने और गरिमा के साथ जीने का अवसर मिलता है।",
  "Three paths, one shared purpose.": "तीन राहें, एक साझा उद्देश्य।",
  "Scroll to see each focus area move around a shared centre.":
    "हर कार्यक्षेत्र को साझा केंद्र के चारों ओर घूमते देखने के लिए स्क्रॉल करें।",
  "CARE & WELLBEING": "देखभाल और कल्याण",
  "LEARNING & OPPORTUNITY": "सीखने और अवसर",
  "COMMUNITY & SUPPORT": "समुदाय और सहयोग",
  "Care that supports healthier communities.": "स्वस्थ समुदायों के लिए देखभाल।",
  "Proposed work focused on health awareness, wellbeing and access to reliable information.":
    "स्वास्थ्य जागरूकता, कल्याण और विश्वसनीय जानकारी तक पहुँच पर केंद्रित प्रस्तावित कार्य।",
  "Learning that opens new possibilities.": "सीखना, नए अवसरों की शुरुआत।",
  "Encouraging learning, curiosity and educational opportunities for individuals and communities.":
    "लोगों और समुदायों के लिए सीखने, जिज्ञासा और शिक्षा के अवसरों को प्रोत्साहित करना।",
  "Community support rooted in dignity.": "गरिमा पर आधारित सामुदायिक सहयोग।",
  "Exploring inclusive, community-oriented support initiatives that uphold dignity and wellbeing.":
    "गरिमा और कल्याण को बढ़ावा देने वाली समावेशी सामुदायिक सहयोग पहलों की संभावनाएँ तलाशना।",
  "Our commitment begins with people.": "हमारी प्रतिबद्धता लोगों से शुरू होती है।",
  "02 / WHO WE ARE": "०२ / हम कौन हैं",
  "03 / WHAT WE DO": "०३ / हम क्या करते हैं",
  "We believe stronger communities grow when people have access to opportunity, care and support. Our work is centred around five areas of social welfare.":
    "हमारा विश्वास है कि अवसर, देखभाल और सहयोग मिलने पर समुदाय मजबूत बनते हैं। हमारा कार्य समाज कल्याण के पाँच क्षेत्रों पर केंद्रित है।",
  "See all programmes": "सभी कार्यक्रम देखें",
  "Healthier communities, stronger futures.": "स्वस्थ समुदाय, सशक्त भविष्य।",
  "Our proposed work focuses on health awareness, wellbeing and helping communities connect with reliable information.":
    "हमारा प्रस्तावित कार्य स्वास्थ्य जागरूकता, कल्याण और समुदायों को विश्वसनीय जानकारी से जोड़ने पर केंद्रित है।",
  "Opening doors through learning.": "सीखने से खुलते अवसरों के द्वार।",
  "Encouraging learning opportunities and educational awareness that can help individuals grow.":
    "व्यक्तिगत विकास में सहायक सीखने के अवसरों और शैक्षिक जागरूकता को प्रोत्साहित करना।",
  "Building opportunity and confidence.": "अवसर और आत्मविश्वास का निर्माण।",
  "Promoting women's welfare, awareness, dignity and opportunities for participation.":
    "महिला कल्याण, जागरूकता, गरिमा और सहभागिता के अवसरों को बढ़ावा देना।",
  "Every child deserves a chance.": "हर बच्चे को अवसर मिलना चाहिए।",
  "Supporting proposed initiatives focused on children's wellbeing, care, protection and development.":
    "बच्चों के कल्याण, देखभाल, सुरक्षा और विकास पर केंद्रित प्रस्तावित पहलों को सहयोग देना।",
  "Compassion translated into action.": "संवेदना से सार्थक कार्य तक।",
  "Working towards inclusive social welfare and community-oriented support initiatives.":
    "समावेशी समाज कल्याण और समुदाय-केंद्रित सहयोग पहलों की दिशा में काम करना।",
  "Programme areas": "कार्यक्रम क्षेत्र",
  "Core areas of planned work": "प्रस्तावित कार्य के मुख्य क्षेत्र",
  Objectives: "उद्देश्य",
  "Goals guiding the programme framework": "कार्यक्रम की रूपरेखा के मार्गदर्शक लक्ष्य",
  "Proposed activities": "प्रस्तावित गतिविधियाँ",
  "Planned activities across the focus areas": "कार्यक्षेत्रों में नियोजित गतिविधियाँ",
  "OUR FRAMEWORK": "हमारी कार्य-रूपरेखा",
  "A clear plan for meaningful impact.": "सार्थक बदलाव के लिए स्पष्ट योजना।",
  "These figures describe the foundation's programme framework and proposed work, not completed beneficiary outcomes.":
    "ये आँकड़े फाउंडेशन की कार्यक्रम रूपरेखा और प्रस्तावित कार्य दर्शाते हैं; ये लाभार्थियों पर पूर्ण हुए प्रभाव के आँकड़े नहीं हैं।",
  "Slide": "स्लाइड",
  "of": "में से",
  "Foundation stories and hero": "फाउंडेशन की कहानियाँ",
  "Story slide navigation": "कहानी स्लाइड नेविगेशन",
  "Go to slide": "स्लाइड पर जाएँ",
  Scroll: "स्क्रॉल करें",
  "Explore this focus area": "इस कार्यक्षेत्र को जानें",
  "A stronger future grows when communities move forward together.":
    "जब समुदाय मिलकर आगे बढ़ते हैं, तो बेहतर भविष्य आकार लेता है।",
  "We work alongside communities to nurture wellbeing, learning and dignity through thoughtful local initiatives.":
    "स्थानीय पहलों के माध्यम से कल्याण, शिक्षा और गरिमा को बढ़ावा देने के लिए हम समुदायों के साथ काम करते हैं।",
  "Illustrative photograph related to community healthcare": "सामुदायिक स्वास्थ्य सेवा से जुड़ा सांकेतिक चित्र",
  "Illustrative photograph of children learning in a classroom": "कक्षा में सीखते बच्चों का सांकेतिक चित्र",
  "Illustrative photograph of people connecting at a community gathering": "सामुदायिक मिलन में लोगों का सांकेतिक चित्र",
  "Children spending time together": "साथ समय बिताते बच्चे",
  "Students learning in a classroom": "कक्षा में सीखते विद्यार्थी",
  "Children learning and playing together": "सीखते और खेलते बच्चे",
  "Be the reason a child smiles.": "किसी बच्चे की मुस्कान की वजह बनें।",
  "Empowering the next generation.": "अगली पीढ़ी को सशक्त बनाएँ।",
  "Join 1000 people building a better tomorrow.": "बेहतर कल बनाने वाले 1000 लोगों से जुड़ें।",
  "Together, we can create opportunities for every child.": "मिलकर हम हर बच्चे के लिए अवसर बना सकते हैं।",
  "Join our community": "हमारे समुदाय से जुड़ें",
  "Inspire change. Inspire education.": "बदलाव और शिक्षा को प्रेरित करें।",
  "One Child.": "एक बच्चा।",
  "One Teacher.": "एक शिक्षक।",
  "One Book.": "एक किताब।",
  "Can change the world.": "दुनिया बदल सकती है।",
  "Students showing improved academic performance.": "बेहतर शैक्षणिक प्रदर्शन करने वाले विद्यार्थी।",
  "Our vision": "हमारी दृष्टि",
  "A society built on dignity and opportunity.": "गरिमा और अवसरों पर आधारित समाज।",
  "To contribute towards an inclusive and compassionate society where people can access opportunities for education, healthcare, wellbeing and social development.":
    "एक समावेशी और संवेदनशील समाज के निर्माण में योगदान देना, जहाँ लोगों को शिक्षा, स्वास्थ्य सेवा, कल्याण और सामाजिक विकास के अवसर मिलें।",
  "Our mission": "हमारा मिशन",
  "Turning shared responsibility into action.": "साझी जिम्मेदारी को कार्य में बदलना।",
  "To work towards social welfare through initiatives focused on healthcare, education, child welfare, women's welfare and other community-oriented services.":
    "स्वास्थ्य सेवा, शिक्षा, बाल कल्याण, महिला कल्याण और अन्य समुदाय-केंद्रित सेवाओं की पहलों के माध्यम से समाज कल्याण के लिए काम करना।",
  "A future where every life matters.": "ऐसा भविष्य जहाँ हर जीवन महत्वपूर्ण हो।",
  "We envision a society where compassion, opportunity and collective responsibility help every individual move towards a life of dignity.":
    "हम ऐसे समाज की कल्पना करते हैं जहाँ संवेदना, अवसर और सामूहिक जिम्मेदारी हर व्यक्ति को गरिमापूर्ण जीवन की ओर बढ़ने में मदद करें।",
  "Illustrative stock photograph of people connecting at a community gathering": "सामुदायिक मिलन में लोगों का सांकेतिक चित्र",
  "Our belief": "हमारा विश्वास",
  "Meaningful change begins when we work together.": "सार्थक बदलाव मिलकर काम करने से शुरू होता है।",
  "Rooted in compassion. Guided by purpose. Open to all.": "संवेदना से जुड़े। उद्देश्य से प्रेरित। सभी के लिए खुले।",
  "ROOTED IN COMMUNITY": "समुदाय से जुड़े",
  "Care today.": "आज देखभाल।",
  "Brighter futures tomorrow.": "कल उज्ज्वल भविष्य।",
  "From learning and wellbeing to community support, progress begins by listening, standing together and making room for possibility.":
    "शिक्षा और कल्याण से लेकर सामुदायिक सहयोग तक, प्रगति सुनने, साथ खड़े होने और नए अवसर बनाने से शुरू होती है।",
  "LEARNING OPENS DOORS": "शिक्षा अवसरों के द्वार खोलती है",
  "GROWING STRONGER TOGETHER": "मिलकर मजबूत बनें",
  "CULTURE KEEPS US CONNECTED": "संस्कृति हमें जोड़े रखती है",
  "A shared effort can make room for a brighter tomorrow.": "साझा प्रयास उज्ज्वल कल का रास्ता बना सकता है।",
  "Discover our story": "हमारी कहानी जानें",
  "See How Lives Are Changing": "देखें, जीवन कैसे बदल रहे हैं",
  "Our Chairperson's keynote address at AVPN Global Conference in Hong Kong.":
    "हांगकांग में AVPN वैश्विक सम्मेलन में हमारी अध्यक्ष का मुख्य संबोधन।",
  "Leadership & Impact": "नेतृत्व और प्रभाव",
  "When we empower families, we transform the nation.": "परिवारों को सशक्त बनाकर हम देश को बदलते हैं।",
  "Community Development": "सामुदायिक विकास",
  "Building brighter futures through education and opportunity.": "शिक्षा और अवसरों से उज्ज्वल भविष्य बनाएँ।",
  "Empowering women to create stronger communities.": "महिलाओं को मजबूत समुदाय बनाने के लिए सशक्त करना।",
  "Women Empowerment": "महिला सशक्तिकरण",
  "Creating healthier communities through accessible healthcare.": "सुलभ स्वास्थ्य सेवा से स्वस्थ समुदाय बनाना।",
  "Show previous story": "पिछली कहानी दिखाएँ",
  "Show next story": "अगली कहानी दिखाएँ",
  "Previous story": "पिछली कहानी",
  "Next story": "अगली कहानी",
  "Go to story": "कहानी पर जाएँ",
  Explore: "जानें",
  "Healthcare, education and community welfare stories": "स्वास्थ्य, शिक्षा और सामुदायिक कल्याण की कहानियाँ",
  "Stories of learning and community growth": "सीखने और सामुदायिक विकास की कहानियाँ",
  "HEALTHIER COMMUNITIES, STRONGER FUTURES": "स्वस्थ समुदाय, सशक्त भविष्य",
  "Volunteer interest": "स्वयंसेवा में रुचि",
  "Tell us about": "हमें बताएँ",
  "your interest.": "आपकी रुचि के बारे में।",
  "Share a little about your interests and experience. Our team will review your enquiry and follow up with you.":
    "अपनी रुचियों और अनुभव के बारे में बताएँ। हमारी टीम आपकी पूछताछ की समीक्षा करके आपसे संपर्क करेगी।",
  "Responsible participation": "जिम्मेदार सहभागिता",
  "Any role details or screening requirements will be discussed with you before an opportunity is confirmed.":
    "किसी अवसर की पुष्टि से पहले भूमिका और जाँच संबंधी आवश्यकताओं पर आपसे चर्चा की जाएगी।",
  "People working together in a volunteering activity": "स्वयंसेवा गतिविधि में साथ काम करते लोग",
  "Get involved": "हमसे जुड़ें",
  "Volunteer Enquiry": "स्वयंसेवा संबंधी पूछताछ",
  "Your enquiry will be sent to the foundation team for review. Please do not include sensitive personal information.":
    "आपकी पूछताछ समीक्षा के लिए फाउंडेशन की टीम को भेजी जाएगी। कृपया संवेदनशील व्यक्तिगत जानकारी साझा न करें।",
  "Full Name": "पूरा नाम",
  "Enter your name": "अपना नाम दर्ज करें",
  "Email Address": "ईमेल पता",
  "Enter your email": "अपना ईमेल दर्ज करें",
  "Phone Number": "फ़ोन नंबर",
  "Enter your phone": "अपना फ़ोन नंबर दर्ज करें",
  "City / State": "शहर / राज्य",
  "Enter your location": "अपना स्थान दर्ज करें",
  "Area of Interest": "रुचि का क्षेत्र",
  "Select an area": "एक क्षेत्र चुनें",
  "Healthcare awareness": "स्वास्थ्य जागरूकता",
  "Community support": "सामुदायिक सहयोग",
  "Digital and communication": "डिजिटल और संचार",
  Other: "अन्य",
  "Skills and Experience": "कौशल और अनुभव",
  "Briefly describe your skills and interests": "अपने कौशल और रुचियों के बारे में संक्षेप में बताएँ",
  "Send volunteer enquiry": "स्वयंसेवा संबंधी पूछताछ भेजें",
  "Sending enquiry…": "पूछताछ भेजी जा रही है…",
  "Thank you. Your enquiry has been sent to our team.": "धन्यवाद। आपकी पूछताछ हमारी टीम को भेज दी गई है।",
  "The contact service is not configured. Please try again later.": "संपर्क सेवा अभी कॉन्फ़िगर नहीं है। कृपया बाद में फिर प्रयास करें।",
  "We couldn't send your enquiry right now. Please try again later.": "अभी आपकी पूछताछ नहीं भेजी जा सकी। कृपया बाद में फिर प्रयास करें।",
  "We couldn't send your enquiry. Please try again later.": "आपकी पूछताछ नहीं भेजी जा सकी। कृपया बाद में फिर प्रयास करें।",
  "We couldn't connect. Please try again.": "कनेक्शन नहीं हो सका। कृपया फिर प्रयास करें।",
  "We received an unexpected response. Please try again.": "अनपेक्षित जवाब मिला। कृपया फिर प्रयास करें।",
  "Partnership Enquiry": "साझेदारी संबंधी पूछताछ",
  "Let's explore a": "आइए तलाशें एक",
  "shared opportunity.": "साझा अवसर।",
  "Organisations and institutions interested in exploring potential collaboration can review this planned enquiry form as a preview of the information intended to be collected.":
    "संभावित सहयोग तलाशने में रुचि रखने वाले संगठन और संस्थान इस पूछताछ फ़ॉर्म में माँगी जाने वाली जानकारी देख सकते हैं।",
  "Registered Office": "पंजीकृत कार्यालय",
  "Get in touch": "संपर्क करें",
  "Our Gallery": "हमारी गैलरी",
  "Stories, Culture": "कहानियाँ, संस्कृति",
  "& Community": "और समुदाय",
  "A visual space celebrating community, learning, well-being and the cultural roots that inspire our foundation.":
    "समुदाय, शिक्षा, कल्याण और हमारे फाउंडेशन को प्रेरित करने वाली सांस्कृतिक जड़ों का उत्सव मनाने वाला दृश्य-संग्रह।",
  "Explore Gallery": "गैलरी देखें",
  Culture: "संस्कृति",
  Connection: "जुड़ाव",
  "Illustrative image collection": "उदाहरणात्मक चित्र-संग्रह",
  "These are temporary stock images used for website design. They do not represent actual foundation activities, beneficiaries or events. Replace them with approved photographs before publication.":
    "ये वेबसाइट डिज़ाइन के लिए अस्थायी स्टॉक चित्र हैं। ये फाउंडेशन की वास्तविक गतिविधियों, लाभार्थियों या आयोजनों को नहीं दर्शाते। प्रकाशन से पहले इन्हें स्वीकृत तस्वीरों से बदलें।",
  "Visual Collection": "दृश्य-संग्रह",
  "Explore Our Gallery": "हमारी गैलरी देखें",
  "Browse photographs by theme and category.": "विषय और श्रेणी के अनुसार तस्वीरें देखें।",
  Images: "तस्वीरें",
  "Gallery categories": "गैलरी की श्रेणियाँ",
  All: "सभी",
  View: "देखें",
  "View Image": "तस्वीर देखें",
  "No images are available in this category.": "इस श्रेणी में कोई तस्वीर उपलब्ध नहीं है।",
  "Our Cultural Roots": "हमारी सांस्कृतिक जड़ें",
  "Discover the Beauty of Mithila Heritage": "मिथिला की विरासत की सुंदरता जानें",
  "Explore the artistic traditions, cultural expressions and heritage of the Mithila region.":
    "मिथिला क्षेत्र की कलात्मक परंपराओं, सांस्कृतिक अभिव्यक्तियों और विरासत को जानें।",
  "Discover Mithila": "मिथिला को जानें",
  "Close image viewer": "तस्वीर देखने का दृश्य बंद करें",
  "Community Connections": "सामुदायिक जुड़ाव",
  "Learning Together": "मिलकर सीखना",
  "Health and Well-being": "स्वास्थ्य और कल्याण",
  "A Culture of Togetherness": "साथ रहने की संस्कृति",
  "Knowledge for Tomorrow": "कल के लिए ज्ञान",
  "Care and Compassion": "देखभाल और करुणा",
  "Mithila-Inspired Art": "मिथिला से प्रेरित कला",
  "Traditions and Creativity": "परंपराएँ और रचनात्मकता",
  "People and Possibilities": "लोग और संभावनाएँ",
  "A World of Learning": "शिक्षा की दुनिया",
  "Artistic Expression": "कलात्मक अभिव्यक्ति",
  "Building Connections": "जुड़ाव बनाना",
  "An illustrative photograph representing community participation and collaboration.": "सामुदायिक सहभागिता और सहयोग दर्शाती उदाहरणात्मक तस्वीर।",
  "An illustrative photograph representing learning and educational opportunity.": "शिक्षा और शैक्षिक अवसर दर्शाती उदाहरणात्मक तस्वीर।",
  "An illustrative photograph representing healthcare awareness and well-being.": "स्वास्थ्य जागरूकता और कल्याण दर्शाती उदाहरणात्मक तस्वीर।",
  "An illustrative photograph representing human connection and community.": "मानवीय जुड़ाव और समुदाय दर्शाती उदाहरणात्मक तस्वीर।",
  "An illustrative photograph representing education and learning.": "शिक्षा और सीखना दर्शाती उदाहरणात्मक तस्वीर।",
  "An illustrative photograph representing care and health awareness.": "देखभाल और स्वास्थ्य जागरूकता दर्शाती उदाहरणात्मक तस्वीर।",
  "A temporary illustrative art image. Replace with an approved Mithila art photograph.": "यह एक अस्थायी उदाहरणात्मक कला-चित्र है। इसे मिथिला कला की स्वीकृत तस्वीर से बदलें।",
  "A temporary illustrative art image. Replace with authentic Mithila cultural imagery.": "यह एक अस्थायी उदाहरणात्मक कला-चित्र है। इसे मिथिला की प्रामाणिक सांस्कृतिक तस्वीर से बदलें।",
  "An illustrative photograph representing people coming together.": "लोगों के साथ आने को दर्शाती उदाहरणात्मक तस्वीर।",
  "An illustrative photograph representing children's learning.": "बच्चों की शिक्षा दर्शाती उदाहरणात्मक तस्वीर।",
  "A temporary illustrative art image. Replace with authentic Mithila artwork.": "यह एक अस्थायी उदाहरणात्मक कला-चित्र है। इसे मिथिला की प्रामाणिक कलाकृति से बदलें।",
  "An illustrative photograph representing community connection.": "सामुदायिक जुड़ाव दर्शाती उदाहरणात्मक तस्वीर।",
  "The Living Heritage": "जीवंत विरासत",
  "of Mithila": "मिथिला की",
  "Rooted in the cultural identity of Mithila, we recognise the importance of preserving traditions, celebrating creativity and passing cultural knowledge to future generations.":
    "मिथिला की सांस्कृतिक पहचान से जुड़कर, हम परंपराओं के संरक्षण, रचनात्मकता के उत्सव और सांस्कृतिक ज्ञान को अगली पीढ़ियों तक पहुँचाने के महत्व को समझते हैं।",
  "Explore Our Heritage": "हमारी विरासत जानें",
  "Decorative artwork representing artistic expression": "कलात्मक अभिव्यक्ति दर्शाती सजावटी कलाकृति",
  Tradition: "परंपरा",
  Creativity: "रचनात्मकता",
  Identity: "पहचान",
  "Artistic creative work": "कलात्मक रचनात्मक कार्य",
  Mithila: "मिथिला",
  "A Cultural Legacy": "एक सांस्कृतिक विरासत",
  "A Heritage of Art, Stories and Shared Traditions": "कला, कहानियों और साझा परंपराओं की विरासत",
  "Mithila is a culturally distinctive region associated with northern Bihar and adjoining parts of Nepal. Its identity is reflected in its languages, literature, festivals, customs, traditional knowledge and artistic practices.":
    "मिथिला एक विशिष्ट सांस्कृतिक क्षेत्र है, जो उत्तरी बिहार और नेपाल के आसपास के हिस्सों से जुड़ा है। इसकी पहचान भाषाओं, साहित्य, त्योहारों, रीति-रिवाजों, पारंपरिक ज्ञान और कलात्मक प्रथाओं में झलकती है।",
  "The region is especially recognised for Madhubani painting, a traditional art form with distinctive patterns, detailed compositions and themes drawn from nature, daily life and cultural narratives.":
    "यह क्षेत्र विशेष रूप से मधुबनी चित्रकला के लिए जाना जाता है—एक पारंपरिक कला रूप, जिसमें विशिष्ट पैटर्न, बारीक रचनाएँ और प्रकृति, दैनिक जीवन तथा सांस्कृतिक कथाओं से लिए गए विषय शामिल हैं।",
  "Aman Mithila Seva Foundation acknowledges these cultural roots as an important part of its identity and seeks to encourage awareness and appreciation of Mithila's heritage.":
    "अमन मिथिला सेवा फाउंडेशन इन सांस्कृतिक जड़ों को अपनी पहचान का महत्वपूर्ण हिस्सा मानता है और मिथिला की विरासत के प्रति जागरूकता और सराहना को प्रोत्साहित करना चाहता है।",
  "About Our Foundation": "हमारे फाउंडेशन के बारे में",
  "Cultural Expressions": "सांस्कृतिक अभिव्यक्तियाँ",
  "Celebrating the Traditions of Mithila": "मिथिला की परंपराओं का उत्सव",
  "An introduction to selected artistic and cultural expressions associated with the region.":
    "इस क्षेत्र से जुड़ी चुनिंदा कलात्मक और सांस्कृतिक अभिव्यक्तियों का परिचय।",
  "Madhubani Painting": "मधुबनी चित्रकला",
  "A celebrated visual art tradition associated with the Mithila region, known for its intricate lines, expressive figures and decorative compositions.":
    "मिथिला क्षेत्र से जुड़ी एक प्रसिद्ध दृश्य कला परंपरा, जो बारीक रेखाओं, भावपूर्ण आकृतियों और सजावटी रचनाओं के लिए जानी जाती है।",
  "Nature-Inspired Motifs": "प्रकृति से प्रेरित आकृतियाँ",
  "Flowers, plants, animals and natural forms are recurring inspirations in traditional Mithila artistic expression.":
    "फूल, पौधे, पशु और प्राकृतिक रूप मिथिला की पारंपरिक कलात्मक अभिव्यक्तियों में बार-बार प्रेरणा बनते हैं।",
  "Stories and Traditions": "कहानियाँ और परंपराएँ",
  "Regional stories, customs, celebrations and shared knowledge contribute to the cultural identity of Mithila.":
    "क्षेत्रीय कहानियाँ, रीति-रिवाज, उत्सव और साझा ज्ञान मिथिला की सांस्कृतिक पहचान में योगदान देते हैं।",
  "The photographs on this page are illustrative stock imagery, not verified photographs of traditional Mithila artwork.":
    "इस पृष्ठ की तस्वीरें उदाहरणात्मक स्टॉक चित्र हैं, पारंपरिक मिथिला कलाकृतियों की सत्यापित तस्वीरें नहीं।",
  "What Heritage Means to Us": "हमारे लिए विरासत का अर्थ",
  "Keeping Cultural Identity Meaningful": "सांस्कृतिक पहचान को अर्थपूर्ण बनाए रखना",
  "Cultural Identity": "सांस्कृतिक पहचान",
  "Respecting the heritage and traditions that connect communities to their roots.": "उन विरासतों और परंपराओं का सम्मान करना जो समुदायों को उनकी जड़ों से जोड़ती हैं।",
  "Creative Expression": "रचनात्मक अभिव्यक्ति",
  "Recognising the value of traditional art, creativity and cultural storytelling.": "पारंपरिक कला, रचनात्मकता और सांस्कृतिक कहानी-कथन के महत्व को पहचानना।",
  "Heritage Awareness": "विरासत के प्रति जागरूकता",
  "Encouraging interest in regional history, cultural knowledge and preservation.": "क्षेत्रीय इतिहास, सांस्कृतिक ज्ञान और संरक्षण में रुचि को प्रोत्साहित करना।",
  "Our roots connect us to our past, while our values guide the future we hope to build.":
    "हमारी जड़ें हमें अतीत से जोड़ती हैं, जबकि हमारे मूल्य उस भविष्य का मार्गदर्शन करते हैं जिसे हम बनाना चाहते हैं।",
  "Explore More": "और जानें",
  "Discover Our Purpose and Work": "हमारा उद्देश्य और कार्य जानें",
  "Learn more about the foundation, its objectives and its proposed areas of social development.":
    "फाउंडेशन, उसके उद्देश्यों और सामाजिक विकास के प्रस्तावित क्षेत्रों के बारे में अधिक जानें।",
  Blog: "ब्लॉग",
  News: "समाचार",
  "Explore perspectives on social welfare, education, healthcare, women's welfare and the cultural heritage of Mithila.":
    "समाज कल्याण, शिक्षा, स्वास्थ्य सेवा, महिला कल्याण और मिथिला की सांस्कृतिक विरासत से जुड़े दृष्टिकोण जानें।",
  "Knowledge & awareness": "ज्ञान और जागरूकता",
  "Foundation perspectives": "फाउंडेशन के दृष्टिकोण",
  "Featured Article": "विशेष लेख",
  "Read Article": "लेख पढ़ें",
  "Explore Our Articles": "हमारे लेख देखें",
  "Latest from the Blog": "ब्लॉग से नवीनतम",
  "Search articles...": "लेख खोजें...",
  "Search articles": "लेख खोजें",
  "Article categories": "लेख श्रेणियाँ",
  Read: "पढ़ें",
  "Read More": "और पढ़ें",
  "No articles found": "कोई लेख नहीं मिला",
  "Try another search term or select a different category.": "कोई अन्य शब्द खोजें या दूसरी श्रेणी चुनें।",
  "Clear Filters": "फ़िल्टर हटाएँ",
  "Stay Connected": "जुड़े रहें",
  "Stories that inspire positive change.": "सकारात्मक बदलाव को प्रेरित करने वाली कहानियाँ।",
  "Visit our website for future articles and verified foundation updates.":
    "आगामी लेखों और फाउंडेशन की सत्यापित जानकारी के लिए हमारी वेबसाइट देखें।",
  "Back to Blog": "ब्लॉग पर वापस जाएँ",
  "About this article": "इस लेख के बारे में",
  "This article shares general information and the foundation's stated areas of interest. Proposed activities should not be interpreted as completed projects or verified impact.":
    "यह लेख सामान्य जानकारी और फाउंडेशन के घोषित रुचि-क्षेत्र साझा करता है। प्रस्तावित गतिविधियों को पूर्ण परियोजनाएँ या सत्यापित प्रभाव न समझें।",
  "Explore More Articles": "और लेख देखें",
  "Working towards a more inclusive society.": "अधिक समावेशी समाज की दिशा में प्रयासरत।",
  "Learn about our vision, mission and focus areas for social welfare.": "समाज कल्याण के लिए हमारी दृष्टि, मिशन और कार्यक्षेत्र जानें।",
  "Interested in our work?": "हमारे कार्य में रुचि है?",
  "Contact the foundation to learn more about its objectives and proposed initiatives.":
    "फाउंडेशन के उद्देश्यों और प्रस्तावित पहलों के बारे में जानने के लिए संपर्क करें।",
  "Keep Reading": "पढ़ते रहें",
  "Related Articles": "संबंधित लेख",
  "Building Stronger Communities Through Social Service": "सामाजिक सेवा से मजबूत समुदाय बनाना",
  "Why community participation, compassion and long-term commitment matter when working towards a more inclusive society.":
    "अधिक समावेशी समाज की दिशा में काम करते समय सामुदायिक सहभागिता, करुणा और दीर्घकालिक प्रतिबद्धता क्यों महत्वपूर्ण हैं।",
  "The importance of community participation": "सामुदायिक सहभागिता का महत्व",
  "Strong communities are built when people participate, support one another and work together towards shared goals. Social service is not only about providing assistance. It is also about understanding local needs and creating opportunities for people to contribute.":
    "मजबूत समुदाय तब बनते हैं जब लोग भाग लेते हैं, एक-दूसरे का सहयोग करते हैं और साझा लक्ष्यों के लिए मिलकर काम करते हैं। सामाजिक सेवा केवल सहायता देने तक सीमित नहीं है; इसमें स्थानीय ज़रूरतों को समझना और लोगों के योगदान के अवसर बनाना भी शामिल है।",
  "Community participation helps ensure that initiatives are relevant to the people they are intended to support. Listening to local voices can help identify challenges, priorities and practical solutions.":
    "सामुदायिक सहभागिता यह सुनिश्चित करने में मदद करती है कि पहलें उन लोगों के लिए प्रासंगिक हों जिनकी सहायता का उद्देश्य है। स्थानीय लोगों की बात सुनने से चुनौतियों, प्राथमिकताओं और व्यावहारिक समाधानों की पहचान हो सकती है।",
  "A people-centred approach": "लोगों को केंद्र में रखने वाला दृष्टिकोण",
  "A people-centred approach begins with dignity, inclusion and respect. Every individual should have the opportunity to access essential services and participate in community life.":
    "लोगों को केंद्र में रखने वाला दृष्टिकोण गरिमा, समावेशन और सम्मान से शुरू होता है। हर व्यक्ति को आवश्यक सेवाओं तक पहुँचने और सामुदायिक जीवन में भाग लेने का अवसर मिलना चाहिए।",
  "Organisations working in social welfare can support this approach by developing responsible programmes, building partnerships and maintaining transparency in their work.":
    "समाज कल्याण में काम करने वाले संगठन जिम्मेदार कार्यक्रम विकसित करके, साझेदारियाँ बनाकर और अपने काम में पारदर्शिता रखकर इस दृष्टिकोण को सहयोग दे सकते हैं।",
  "Working towards inclusive development": "समावेशी विकास की दिशा में काम",
  "Education, healthcare, child welfare and women's welfare are interconnected areas of social development. Progress in one area can support positive change in others.":
    "शिक्षा, स्वास्थ्य सेवा, बाल कल्याण और महिला कल्याण सामाजिक विकास के परस्पर जुड़े क्षेत्र हैं। एक क्षेत्र की प्रगति दूसरे क्षेत्रों में सकारात्मक बदलाव को सहयोग दे सकती है।",
  "Aman Mithila Seva Foundation aims to work towards these areas through planned social welfare initiatives across India.":
    "अमन मिथिला सेवा फाउंडेशन पूरे भारत में नियोजित समाज कल्याण पहलों के माध्यम से इन क्षेत्रों में काम करना चाहता है।",
  "Why Access to Education Matters for Every Child": "हर बच्चे के लिए शिक्षा तक पहुँच क्यों महत्वपूर्ण है",
  "Understanding how accessible, inclusive and supportive learning environments can help children build a stronger future.":
    "जानें कि सुलभ, समावेशी और सहयोगपूर्ण शिक्षा का वातावरण बच्चों को मजबूत भविष्य बनाने में कैसे मदद कर सकता है।",
  "Education creates opportunities": "शिक्षा अवसर पैदा करती है",
  "Education gives children the knowledge and skills to understand the world around them. It can help them develop confidence, communicate effectively and make informed decisions.":
    "शिक्षा बच्चों को अपने आसपास की दुनिया समझने के लिए ज्ञान और कौशल देती है। इससे उनमें आत्मविश्वास, प्रभावी संवाद और सोच-समझकर निर्णय लेने की क्षमता विकसित हो सकती है।",
  "Access to education should not depend on a child's background, location or economic circumstances.":
    "शिक्षा तक पहुँच बच्चे की पृष्ठभूमि, स्थान या आर्थिक स्थिति पर निर्भर नहीं होनी चाहिए।",
  "Learning beyond the classroom": "कक्षा से आगे की शिक्षा",
  "A supportive learning environment includes more than textbooks and classrooms. Encouragement, safety, curiosity and access to learning resources all contribute to a child's development.":
    "सहयोगपूर्ण शिक्षा का वातावरण केवल किताबों और कक्षाओं तक सीमित नहीं होता। प्रोत्साहन, सुरक्षा, जिज्ञासा और शैक्षिक संसाधनों तक पहुँच—ये सभी बच्चे के विकास में योगदान देते हैं।",
  "Families, educators and communities can work together to encourage regular learning and help children overcome barriers to education.":
    "परिवार, शिक्षक और समुदाय नियमित शिक्षा को प्रोत्साहित करने और बच्चों की शैक्षिक बाधाएँ दूर करने के लिए मिलकर काम कर सकते हैं।",
  "A commitment to educational welfare": "शैक्षिक कल्याण के प्रति प्रतिबद्धता",
  "Educational welfare is one of the focus areas of Aman Mithila Seva Foundation. The foundation intends to explore initiatives that support learning opportunities and educational inclusion.":
    "शैक्षिक कल्याण अमन मिथिला सेवा फाउंडेशन के कार्यक्षेत्रों में से एक है। फाउंडेशन शिक्षा के अवसरों और समावेशन को सहयोग देने वाली पहलों की संभावनाएँ तलाशना चाहता है।",
  "Community Health: The Foundation of Wellbeing": "सामुदायिक स्वास्थ्य: कल्याण की नींव",
  "A look at awareness, prevention and the importance of making healthcare information easier to understand.":
    "जागरूकता, रोकथाम और स्वास्थ्य जानकारी को आसानी से समझने योग्य बनाने के महत्व पर एक नज़र।",
  "Health is part of everyday life": "स्वास्थ्य रोज़मर्रा के जीवन का हिस्सा है",
  "Health and wellbeing influence how individuals learn, work and participate in their communities. Access to reliable health information can help people make informed choices.":
    "स्वास्थ्य और कल्याण यह प्रभावित करते हैं कि लोग कैसे सीखते, काम करते और समुदायों में भाग लेते हैं। विश्वसनीय स्वास्थ्य जानकारी तक पहुँच सोच-समझकर निर्णय लेने में मदद कर सकती है।",
  "Awareness, timely medical guidance and appropriate healthcare services all have an important role in community wellbeing.":
    "जागरूकता, समय पर चिकित्सा मार्गदर्शन और उपयुक्त स्वास्थ्य सेवाएँ—ये सभी सामुदायिक कल्याण में महत्वपूर्ण भूमिका निभाते हैं।",
  "The role of awareness": "जागरूकता की भूमिका",
  "Clear and accessible information can help communities better understand preventive healthcare, hygiene and the importance of seeking qualified medical advice when needed.":
    "स्पष्ट और सुलभ जानकारी समुदायों को निवारक स्वास्थ्य सेवा, स्वच्छता और ज़रूरत पड़ने पर योग्य चिकित्सा सलाह लेने का महत्व समझने में मदद कर सकती है।",
  "Health awareness activities should be responsible, evidence-informed and respectful of individual circumstances.":
    "स्वास्थ्य जागरूकता गतिविधियाँ जिम्मेदार, प्रमाण-आधारित और व्यक्तिगत परिस्थितियों के प्रति सम्मानपूर्ण होनी चाहिए।",
  "Our focus": "हमारा कार्यक्षेत्र",
  "Healthcare is a proposed focus area of Aman Mithila Seva Foundation. The foundation aims to explore responsible initiatives that contribute to awareness and access to healthcare support.":
    "स्वास्थ्य सेवा अमन मिथिला सेवा फाउंडेशन का प्रस्तावित कार्यक्षेत्र है। फाउंडेशन जागरूकता और स्वास्थ्य सहायता तक पहुँच बढ़ाने वाली जिम्मेदार पहलों की संभावनाएँ तलाशना चाहता है।",
  "Celebrating the Cultural Heritage of Mithila": "मिथिला की सांस्कृतिक विरासत का उत्सव",
  "Discover the importance of preserving Mithila's artistic traditions, cultural expressions and community knowledge.":
    "मिथिला की कलात्मक परंपराओं, सांस्कृतिक अभिव्यक्तियों और सामुदायिक ज्ञान के संरक्षण का महत्व जानें।",
  "A rich cultural identity": "समृद्ध सांस्कृतिक पहचान",
  "Mithila is associated with a distinctive cultural identity expressed through art, traditions, language, stories and community practices.":
    "मिथिला की विशिष्ट सांस्कृतिक पहचान कला, परंपराओं, भाषा, कहानियों और सामुदायिक प्रथाओं में अभिव्यक्त होती है।",
  "Cultural heritage connects generations. It helps communities understand their roots while sharing their traditions with a wider audience.":
    "सांस्कृतिक विरासत पीढ़ियों को जोड़ती है। यह समुदायों को अपनी जड़ों को समझने और परंपराओं को व्यापक दर्शकों तक पहुँचाने में मदद करती है।",
  "The significance of Mithila art": "मिथिला कला का महत्व",
  "Madhubani painting is one of the best-known artistic traditions associated with the Mithila region. Its visual language includes expressive patterns, natural motifs and themes drawn from cultural life.":
    "मधुबनी चित्रकला मिथिला क्षेत्र की सबसे प्रसिद्ध कलात्मक परंपराओं में से एक है। इसकी दृश्य भाषा में भावपूर्ण पैटर्न, प्राकृतिक आकृतियाँ और सांस्कृतिक जीवन से जुड़े विषय शामिल हैं।",
  "Supporting cultural awareness and respecting traditional knowledge can contribute to the continued appreciation of these artistic practices.":
    "सांस्कृतिक जागरूकता को सहयोग देना और पारंपरिक ज्ञान का सम्मान करना इन कलात्मक प्रथाओं की निरंतर सराहना में योगदान दे सकता है।",
  "Preserving heritage for future generations": "आने वाली पीढ़ियों के लिए विरासत का संरक्षण",
  "Cultural preservation can involve documentation, learning opportunities, intergenerational exchange and platforms that help traditional artists and knowledge holders share their work.":
    "सांस्कृतिक संरक्षण में दस्तावेज़ीकरण, शिक्षा के अवसर, पीढ़ियों के बीच ज्ञान-साझाकरण और पारंपरिक कलाकारों तथा ज्ञानधारकों के काम को साझा करने के मंच शामिल हो सकते हैं।",
  "Aman Mithila Seva Foundation recognises its cultural roots in the Mithila region and aims to support awareness of this heritage.":
    "अमन मिथिला सेवा फाउंडेशन मिथिला क्षेत्र में अपनी सांस्कृतिक जड़ों को पहचानता है और इस विरासत के प्रति जागरूकता को सहयोग देना चाहता है।",
  "Supporting Women and Building Inclusive Communities": "महिलाओं को सहयोग और समावेशी समुदायों का निर्माण",
  "Why dignity, equal opportunity, participation and access to resources are important for women's welfare.":
    "महिला कल्याण के लिए गरिमा, समान अवसर, सहभागिता और संसाधनों तक पहुँच क्यों महत्वपूर्ण हैं।",
  "Inclusion begins with opportunity": "समावेशन की शुरुआत अवसर से होती है",
  "Inclusive communities recognise the abilities, experiences and contributions of women. Equal access to opportunities can strengthen families, workplaces and society.":
    "समावेशी समुदाय महिलाओं की क्षमताओं, अनुभवों और योगदान को पहचानते हैं। अवसरों तक समान पहुँच परिवारों, कार्यस्थलों और समाज को मजबूत कर सकती है।",
  "Women's welfare includes access to education, health information, safety, participation and opportunities for personal and economic development.":
    "महिला कल्याण में शिक्षा, स्वास्थ्य जानकारी, सुरक्षा, सहभागिता तथा व्यक्तिगत और आर्थिक विकास के अवसरों तक पहुँच शामिल है।",
  "The importance of support systems": "सहयोग प्रणालियों का महत्व",
  "Supportive networks, accessible information and community participation can help women navigate barriers and make informed decisions.":
    "सहयोगी नेटवर्क, सुलभ जानकारी और सामुदायिक सहभागिता महिलाओं को बाधाओं से निपटने और सोच-समझकर निर्णय लेने में मदद कर सकती है।",
  "Programmes should be designed with respect for individual needs and should encourage meaningful participation rather than making assumptions about communities.":
    "कार्यक्रम व्यक्तिगत ज़रूरतों के सम्मान के साथ बनाए जाने चाहिए और समुदायों के बारे में धारणाएँ बनाने के बजाय सार्थक सहभागिता को प्रोत्साहित करना चाहिए।",
  "Our proposed focus": "हमारा प्रस्तावित कार्यक्षेत्र",
  "Women's welfare is one of the foundation's proposed focus areas. Future initiatives will be developed with attention to community needs, responsible partnerships and practical implementation.":
    "महिला कल्याण फाउंडेशन के प्रस्तावित कार्यक्षेत्रों में से एक है। भावी पहलें सामुदायिक ज़रूरतों, जिम्मेदार साझेदारियों और व्यावहारिक कार्यान्वयन को ध्यान में रखकर विकसित की जाएँगी।",
  "WE WOULD LOVE TO HEAR FROM YOU": "हम आपसे बात करना चाहेंगे",
  "conversation.": "बातचीत से।",
  "Whether you want to learn about our work, explore ways to contribute, or simply say hello, we're always happy to connect.":
    "चाहे आप हमारे कार्य के बारे में जानना चाहें, योगदान के तरीके तलाशें या केवल अभिवादन करना चाहें—हम आपसे जुड़कर खुश होंगे।",
  "Start a conversation": "बातचीत शुरू करें",
  "Explore contact details": "संपर्क विवरण देखें",
  "Children smiling together": "साथ मुस्कुराते बच्चे",
  "A little conversation can create a big change.": "एक छोटी-सी बातचीत बड़ा बदलाव ला सकती है।",
  "CONNECT WITH US": "हमसे जुड़ें",
  "There are many ways to": "जुड़ने के कई तरीके हैं",
  "connect.": "जुड़ें।",
  "Every connection starts somewhere. Choose the way that works best for you and let's take the first step together.":
    "हर जुड़ाव की शुरुआत कहीं न कहीं से होती है। अपने लिए उपयुक्त तरीका चुनें और साथ मिलकर पहला कदम बढ़ाएँ।",
  "VISIT US": "हमसे मिलें",
  "Come say hello.": "आइए, मिलकर बात करें।",
  "Get directions": "रास्ता देखें",
  "GET IN TOUCH": "संपर्क करें",
  "Let's start a conversation.": "आइए बातचीत शुरू करें।",
  "Have a question, an idea, or want to understand our work? We'd love to hear from you.":
    "कोई सवाल है, विचार है या हमारा काम जानना चाहते हैं? हमें आपसे सुनकर खुशी होगी।",
  "Write to us": "हमें लिखें",
  "KNOW US": "हमें जानें",
  "Discover our purpose.": "हमारा उद्देश्य जानें।",
  "Learn more about our vision, our approach, and the communities we work alongside.":
    "हमारी दृष्टि, दृष्टिकोण और जिन समुदायों के साथ हम काम करते हैं, उनके बारे में जानें।",
  "About the foundation": "फाउंडेशन के बारे में",
  "Every meaningful journey begins with a": "हर सार्थक सफ़र की शुरुआत होती है",
  "Phone number (optional)": "फ़ोन नंबर (वैकल्पिक)",
  "Enter your phone number": "अपना फ़ोन नंबर दर्ज करें",
  "I am interested in": "मुझे इसमें रुचि है",
  "General enquiry": "सामान्य पूछताछ",
  "Volunteer enquiry": "स्वयंसेवा संबंधी पूछताछ",
  "Partnership enquiry": "साझेदारी संबंधी पूछताछ",
  "Programme information": "कार्यक्रम की जानकारी",
  "What would you like to discuss?": "आप किस विषय पर बात करना चाहेंगे?",
  "Tell us a little about your enquiry...": "अपनी पूछताछ के बारे में थोड़ा बताएँ...",
  "Send enquiry": "पूछताछ भेजें",
  "Your details will be used to respond to your enquiry. Please don't include sensitive personal information.":
    "आपकी जानकारी का उपयोग आपकी पूछताछ का जवाब देने के लिए किया जाएगा। कृपया संवेदनशील व्यक्तिगत जानकारी साझा न करें।",
  "FIND OUR OFFICE": "हमारा कार्यालय खोजें",
  "A place to": "एक जगह जहाँ",
  "We welcome meaningful conversations and connections. Find our registered office location below.":
    "हम सार्थक बातचीत और जुड़ाव का स्वागत करते हैं। नीचे हमारे पंजीकृत कार्यालय का पता देखें।",
  "REGISTERED OFFICE": "पंजीकृत कार्यालय",
  "Aman Mithila Seva Foundation registered office location": "अमन मिथिला सेवा फाउंडेशन के पंजीकृत कार्यालय का स्थान",
  "GOOD TO KNOW": "जानने योग्य बातें",
  "Frequently asked": "अक्सर पूछे जाने वाले",
  "questions.": "सवाल।",
  "A few helpful answers to questions you may have about the foundation and how you can connect with us.":
    "फाउंडेशन और हमसे जुड़ने के तरीकों के बारे में आपके संभावित सवालों के कुछ उपयोगी जवाब।",
  "Still have a question?": "अभी भी कोई सवाल है?",
  "The foundation's registered office is located at": "फाउंडेशन का पंजीकृत कार्यालय यहाँ स्थित है:",
  "Where is Aman Mithila Seva Foundation registered?": "अमन मिथिला सेवा फाउंडेशन कहाँ पंजीकृत है?",
  "What areas does the foundation focus on?": "फाउंडेशन किन क्षेत्रों पर ध्यान देता है?",
  "The foundation works across areas including healthcare, education, child welfare, women's welfare, and other social services, as set out in its Memorandum of Association.":
    "फाउंडेशन अपने संस्था-पत्र में निर्धारित स्वास्थ्य सेवा, शिक्षा, बाल कल्याण, महिला कल्याण और अन्य सामाजिक सेवाओं के क्षेत्रों में काम करता है।",
  "Can I explore volunteering opportunities?": "क्या मैं स्वयंसेवा के अवसर देख सकता/सकती हूँ?",
  "Yes. If you are interested in contributing your time, skills, or experience, you can explore the volunteering section to learn more.":
    "हाँ। यदि आप अपना समय, कौशल या अनुभव देना चाहते हैं, तो अधिक जानने के लिए स्वयंसेवा अनुभाग देखें।",
  "Explore volunteering": "स्वयंसेवा के अवसर देखें",
  "Can I make an online donation?": "क्या मैं ऑनलाइन दान कर सकता/सकती हूँ?",
  "Online donations are not currently enabled on this website. Please visit the donation information page for updates and further details.":
    "इस वेबसाइट पर अभी ऑनलाइन दान की सुविधा उपलब्ध नहीं है। नवीनतम जानकारी और विवरण के लिए दान संबंधी जानकारी पृष्ठ देखें।",
  "Donation information": "दान संबंधी जानकारी",
  "LET'S MAKE A DIFFERENCE": "आइए बदलाव लाएँ",
  "Change begins when": "बदलाव की शुरुआत तब होती है जब",
  "we come together.": "हम साथ आते हैं।",
  "Every conversation, every idea, and every helping hand can become part of something meaningful. We'd be glad to hear from you.":
    "हर बातचीत, हर विचार और मदद का हर हाथ किसी सार्थक प्रयास का हिस्सा बन सकता है। हमें आपसे सुनकर खुशी होगी।",
  "Organisation Name": "संगठन का नाम",
  "Enter organisation name": "संगठन का नाम दर्ज करें",
  "Contact Person": "संपर्क व्यक्ति",
  "Enter contact person's name": "संपर्क व्यक्ति का नाम दर्ज करें",
  "Business Email": "व्यावसायिक ईमेल",
  "Enter business email": "व्यावसायिक ईमेल दर्ज करें",
  "Partnership Type": "साझेदारी का प्रकार",
  "Select partnership type": "साझेदारी का प्रकार चुनें",
  Institutional: "संस्थागत",
  Educational: "शैक्षिक",
  Community: "समुदाय",
  "Knowledge sharing": "ज्ञान-साझाकरण",
  "Corporate collaboration": "कॉर्पोरेट सहयोग",
  "Proposal / Message": "प्रस्ताव / संदेश",
  "Briefly describe your proposed collaboration": "प्रस्तावित सहयोग के बारे में संक्षेप में बताएँ",
  "Send partnership enquiry": "साझेदारी संबंधी पूछताछ भेजें",
  "Our team will review it and contact you using the details provided.":
    "हमारी टीम इसकी समीक्षा करके दिए गए विवरण के माध्यम से आपसे संपर्क करेगी।",
  "Aman Mithila": "अमन मिथिला",
  "Seva Foundation": "सेवा फाउंडेशन",
  "New Delhi, India": "नई दिल्ली, भारत",
  programme: "कार्यक्रम",
  Health: "स्वास्थ्य",
  "Healthcare & Well-being": "स्वास्थ्य सेवा और कल्याण",
  "Education & Learning": "शिक्षा और सीखना",
  "Child Welfare & Development": "बाल कल्याण और विकास",
  "Women's Welfare & Empowerment": "महिला कल्याण और सशक्तिकरण",
  "Community Development & Social Services": "सामुदायिक विकास और सामाजिक सेवाएँ",
  "Promoting awareness, access to essential health information and community well-being through proposed healthcare initiatives.":
    "प्रस्तावित स्वास्थ्य पहलों के माध्यम से जागरूकता, आवश्यक स्वास्थ्य जानकारी तक पहुँच और सामुदायिक कल्याण को बढ़ावा देना।",
  "A healthier community begins with awareness, access to information and support for people who need it.":
    "स्वस्थ समुदाय की शुरुआत जागरूकता, जानकारी तक पहुँच और ज़रूरतमंद लोगों को सहयोग देने से होती है।",
  "Encourage awareness of preventive healthcare and healthy living.": "निवारक स्वास्थ्य सेवा और स्वस्थ जीवनशैली के प्रति जागरूकता को प्रोत्साहित करना।",
  "Promote access to reliable health information.": "विश्वसनीय स्वास्थ्य जानकारी तक पहुँच को बढ़ावा देना।",
  "Support community awareness around hygiene and sanitation.": "स्वच्छता और साफ़-सफ़ाई के बारे में सामुदायिक जागरूकता को बढ़ावा देना।",
  "Explore initiatives that can help underserved communities connect with healthcare resources.": "ऐसी पहलों की संभावनाएँ तलाशना जो वंचित समुदायों को स्वास्थ्य संसाधनों से जोड़ सकें।",
  "Explore equitable access to preventive, diagnostic and affordable healthcare resources, including mobile services.": "मोबाइल सेवाओं सहित निवारक, जाँच और किफ़ायती स्वास्थ्य संसाधनों तक समान पहुँच के उपाय तलाशना।",
  "Health awareness and education sessions.": "स्वास्थ्य जागरूकता और शिक्षा सत्र।",
  "Community discussions on hygiene, nutrition, sanitation, maternal and child health, and preventive care.": "स्वच्छता, पोषण, साफ़-सफ़ाई, मातृ एवं बाल स्वास्थ्य और निवारक देखभाल पर सामुदायिक चर्चा।",
  "Information-sharing initiatives about available healthcare resources.": "उपलब्ध स्वास्थ्य संसाधनों की जानकारी साझा करने की पहल।",
  "Explore community health camps that may include eye and dental checks or vaccination, with qualified providers and required approvals.": "योग्य सेवा-प्रदाताओं और आवश्यक अनुमतियों के साथ नेत्र एवं दंत जाँच या टीकाकरण वाले सामुदायिक स्वास्थ्य शिविरों की संभावनाएँ तलाशना।",
  "Explore partnerships that could connect communities with clinics, hospitals, diagnostic facilities, mobile health services and affordable or subsidised care, subject to professional oversight and required permissions.": "पेशेवर निगरानी और आवश्यक अनुमतियों के अधीन, समुदायों को क्लिनिक, अस्पताल, जाँच सुविधाओं, मोबाइल स्वास्थ्य सेवाओं और किफ़ायती या सब्सिडी वाली देखभाल से जोड़ने वाली साझेदारियों की संभावनाएँ तलाशना।",
  "Explore appropriate blood-donation activities with authorised blood banks and required approvals.": "अधिकृत रक्त बैंकों और आवश्यक अनुमतियों के साथ उपयुक्त रक्तदान गतिविधियों की संभावनाएँ तलाशना।",
  "Individuals from underserved communities.": "वंचित समुदायों के लोग।",
  "Families requiring health awareness and information.": "स्वास्थ्य जागरूकता और जानकारी की आवश्यकता वाले परिवार।",
  "Children, women and older people who may benefit from community health education.": "बच्चे, महिलाएँ और बुज़ुर्ग जिन्हें सामुदायिक स्वास्थ्य शिक्षा से लाभ मिल सकता है।",
  "The foundation intends to work with qualified healthcare professionals, institutions and community partners. Any medical service or health camp would require appropriate professional oversight and permissions.":
    "फाउंडेशन योग्य स्वास्थ्य पेशेवरों, संस्थानों और सामुदायिक साझेदारों के साथ काम करने का इरादा रखता है। किसी भी चिकित्सा सेवा या स्वास्थ्य शिविर के लिए उचित पेशेवर निगरानी और अनुमति आवश्यक होगी।",
  "The foundation intends to work with qualified healthcare professionals, institutions and community partners. Any clinical, diagnostic, vaccination, blood-donation or health-camp activity would require appropriately authorised providers, professional oversight and applicable permissions.":
    "फाउंडेशन योग्य स्वास्थ्य पेशेवरों, संस्थानों और सामुदायिक साझेदारों के साथ काम करने का इरादा रखता है। किसी भी नैदानिक, जाँच, टीकाकरण, रक्तदान या स्वास्थ्य शिविर गतिविधि के लिए उपयुक्त रूप से अधिकृत सेवा-प्रदाता, पेशेवर निगरानी और लागू अनुमतियाँ आवश्यक होंगी।",
  "Encouraging learning opportunities, educational awareness and access to knowledge for children and young people.":
    "बच्चों और युवाओं के लिए सीखने के अवसरों, शैक्षिक जागरूकता और ज्ञान तक पहुँच को प्रोत्साहित करना।",
  "Education can open doors to opportunity. We aim to encourage learning, curiosity and access to knowledge.":
    "शिक्षा अवसरों के द्वार खोल सकती है। हमारा उद्देश्य सीखने, जिज्ञासा और ज्ञान तक पहुँच को प्रोत्साहित करना है।",
  "Encourage access to educational opportunities.": "शिक्षा के अवसरों तक पहुँच को प्रोत्साहित करना।",
  "Promote foundational learning and curiosity.": "बुनियादी शिक्षा और जिज्ञासा को बढ़ावा देना।",
  "Support awareness of digital literacy and practical skills.": "डिजिटल साक्षरता और व्यावहारिक कौशल के प्रति जागरूकता को बढ़ावा देना।",
  "Explore ways to reduce barriers that prevent children from learning.": "बच्चों की शिक्षा में आने वाली बाधाओं को कम करने के उपाय तलाशना।",
  "Explore literacy, remedial education, scholarships and learning materials, while encouraging digital and vocational skills and Mithila language, art and culture.": "साक्षरता, उपचारात्मक शिक्षा, छात्रवृत्ति और सीखने की सामग्री के उपाय तलाशना तथा डिजिटल और व्यावसायिक कौशल एवं मिथिला की भाषा, कला और संस्कृति को प्रोत्साहित करना।",
  "Proposed educational awareness sessions.": "प्रस्तावित शैक्षिक जागरूकता सत्र।",
  "Learning-support and mentoring initiatives.": "सीखने में सहयोग और मार्गदर्शन की पहल।",
  "Digital literacy and basic computer awareness activities.": "डिजिटल साक्षरता और बुनियादी कंप्यूटर जागरूकता गतिविधियाँ।",
  "Exploration of learning material and educational resource support.": "सीखने की सामग्री और शैक्षिक संसाधन सहायता की संभावनाएँ तलाशना।",
  "Explore literacy, remedial and adult-learning initiatives with schools, libraries and community learning centres.": "स्कूलों, पुस्तकालयों और सामुदायिक शिक्षण केंद्रों के साथ साक्षरता, उपचारात्मक शिक्षा और वयस्क-शिक्षा पहलों की संभावनाएँ तलाशना।",
  "Explore scholarships and support for books, uniforms, study materials and other learning resources, subject to eligibility and available resources.": "पात्रता और उपलब्ध संसाधनों के अधीन छात्रवृत्ति तथा पुस्तकों, वर्दी, अध्ययन सामग्री और अन्य शैक्षिक संसाधनों के सहयोग की संभावनाएँ तलाशना।",
  "Explore vocational skills and initiatives that introduce or preserve Mithila language, art and culture through educational partnerships.": "शैक्षिक साझेदारियों के माध्यम से व्यावसायिक कौशल तथा मिथिला की भाषा, कला और संस्कृति से परिचित कराने या उन्हें सँजोने वाली पहलों की संभावनाएँ तलाशना।",
  "Children from underserved communities.": "वंचित समुदायों के बच्चे।",
  "Students who need additional learning support.": "अतिरिक्त शैक्षिक सहायता की आवश्यकता वाले विद्यार्थी।",
  "Young people interested in digital and practical skills.": "डिजिटल और व्यावहारिक कौशल में रुचि रखने वाले युवा।",
  "The foundation aims to explore partnerships with educators, schools, volunteers and community institutions to develop responsible and accessible learning initiatives.":
    "फाउंडेशन जिम्मेदार और सुलभ शैक्षिक पहलों के विकास के लिए शिक्षकों, स्कूलों, स्वयंसेवकों और सामुदायिक संस्थानों के साथ साझेदारी की संभावनाएँ तलाशना चाहता है।",
  "Focusing on children's safety, development, awareness and access to supportive environments.":
    "बच्चों की सुरक्षा, विकास, जागरूकता और सहयोगपूर्ण वातावरण तक पहुँच पर ध्यान देना।",
  "Every child deserves dignity, safety, care and an opportunity to grow in a supportive environment.":
    "हर बच्चे को गरिमा, सुरक्षा, देखभाल और सहयोगपूर्ण वातावरण में आगे बढ़ने का अवसर मिलना चाहिए।",
  "Promote awareness of child rights, safety and well-being.": "बाल अधिकारों, सुरक्षा और कल्याण के प्रति जागरूकता बढ़ाना।",
  "Encourage access to education and healthy development.": "शिक्षा और स्वस्थ विकास तक पहुँच को प्रोत्साहित करना।",
  "Support awareness among families and communities.": "परिवारों और समुदायों में जागरूकता को बढ़ावा देना।",
  "Explore child-focused community support initiatives.": "बच्चों पर केंद्रित सामुदायिक सहयोग पहलों की संभावनाएँ तलाशना।",
  "Explore early-childhood learning and nutrition support, including preschool or balwadi settings, alongside support for children out of school.": "स्कूल से बाहर बच्चों के सहयोग के साथ-साथ पूर्व-प्राथमिक या बालवाड़ी स्तर पर शुरुआती शिक्षा और पोषण सहयोग की संभावनाएँ तलाशना।",
  "Child rights and safety awareness sessions.": "बाल अधिकार और सुरक्षा संबंधी जागरूकता सत्र।",
  "Educational and developmental awareness activities.": "शिक्षा और विकास संबंधी जागरूकता गतिविधियाँ।",
  "Parent and caregiver awareness initiatives.": "माता-पिता और देखभालकर्ताओं के लिए जागरूकता पहल।",
  "Exploration of partnerships with qualified child welfare organisations.": "योग्य बाल कल्याण संगठनों के साथ साझेदारी की संभावनाएँ तलाशना।",
  "Explore early-childhood learning and nutrition initiatives, including preschool or balwadi settings and meal support, with qualified partners and required approvals.": "योग्य साझेदारों और आवश्यक अनुमतियों के साथ पूर्व-प्राथमिक या बालवाड़ी शिक्षा तथा भोजन सहयोग सहित शुरुआती शिक्षा और पोषण पहलों की संभावनाएँ तलाशना।",
  "Community awareness to prevent child labour and child marriage and connect out-of-school children with appropriate education and support.": "बाल श्रम और बाल विवाह की रोकथाम तथा स्कूल से बाहर बच्चों को उपयुक्त शिक्षा और सहयोग से जोड़ने के लिए सामुदायिक जागरूकता।",
  "Families and caregivers.": "परिवार और देखभालकर्ता।",
  "Communities seeking greater awareness of child welfare and safety.": "बाल कल्याण और सुरक्षा के बारे में अधिक जागरूकता चाहने वाले समुदाय।",
  "All future child-focused activities will need to follow applicable child protection requirements, safeguarding practices and relevant laws. The foundation intends to work with appropriate experts and organisations.":
    "बच्चों से जुड़ी सभी भावी गतिविधियों में लागू बाल संरक्षण आवश्यकताओं, सुरक्षा प्रक्रियाओं और संबंधित कानूनों का पालन किया जाएगा। फाउंडेशन उपयुक्त विशेषज्ञों और संगठनों के साथ काम करने का इरादा रखता है।",
  "Encouraging awareness, learning, dignity and opportunities that can support women's participation and well-being.":
    "महिलाओं की सहभागिता और कल्याण को सहारा देने वाली जागरूकता, शिक्षा, गरिमा और अवसरों को प्रोत्साहित करना।",
  "Stronger communities grow when women have access to knowledge, opportunity and support.":
    "जब महिलाओं को ज्ञान, अवसर और सहयोग मिलता है, तब समुदाय अधिक मजबूत बनते हैं।",
  "Encourage awareness of women's rights and available support resources.": "महिलाओं के अधिकारों और उपलब्ध सहयोग संसाधनों के प्रति जागरूकता बढ़ाना।",
  "Promote learning and skill-development opportunities.": "शिक्षा और कौशल-विकास के अवसरों को बढ़ावा देना।",
  "Support awareness around health, dignity and well-being.": "स्वास्थ्य, गरिमा और कल्याण के प्रति जागरूकता को बढ़ावा देना।",
  "Explore initiatives that encourage women's participation and economic confidence.": "महिलाओं की सहभागिता और आर्थिक आत्मविश्वास को प्रोत्साहित करने वाली पहलों की संभावनाएँ तलाशना।",
  "Encourage women's participation in self-help groups and livelihood initiatives that support economic opportunity.": "आर्थिक अवसरों को बढ़ावा देने वाले स्वयं सहायता समूहों और आजीविका पहलों में महिलाओं की भागीदारी प्रोत्साहित करना।",
  "Promote awareness of equal opportunity and of ways to prevent gender discrimination and domestic violence, with links to appropriate support.": "उचित सहयोग सेवाओं से जोड़ते हुए समान अवसर तथा लैंगिक भेदभाव और घरेलू हिंसा की रोकथाम के उपायों के प्रति जागरूकता बढ़ाना।",
  "Awareness sessions on rights and available support services.": "अधिकारों और उपलब्ध सहयोग सेवाओं पर जागरूकता सत्र।",
  "Proposed skill-development and learning workshops.": "प्रस्तावित कौशल-विकास और शिक्षा कार्यशालाएँ।",
  "Health and well-being awareness activities.": "स्वास्थ्य और कल्याण संबंधी जागरूकता गतिविधियाँ।",
  "Exploration of community-based livelihood and self-reliance initiatives.": "समुदाय-आधारित आजीविका और आत्मनिर्भरता पहलों की संभावनाएँ तलाशना।",
  "Explore support for women's self-help groups, community livelihoods and self-reliance with suitable partners.": "उपयुक्त साझेदारों के साथ महिला स्वयं सहायता समूहों, सामुदायिक आजीविका और आत्मनिर्भरता के लिए सहयोग की संभावनाएँ तलाशना।",
  "Develop proposed awareness sessions on equality, gender discrimination, domestic violence and available legal, health and support services, with qualified partners.": "योग्य साझेदारों के साथ समानता, लैंगिक भेदभाव, घरेलू हिंसा तथा उपलब्ध कानूनी, स्वास्थ्य और सहयोग सेवाओं पर प्रस्तावित जागरूकता सत्र विकसित करना।",
  "Women from underserved communities.": "वंचित समुदायों की महिलाएँ।",
  "Women interested in learning and skill development.": "शिक्षा और कौशल-विकास में रुचि रखने वाली महिलाएँ।",
  "Women seeking information about support resources and opportunities.": "सहयोग संसाधनों और अवसरों की जानकारी चाहने वाली महिलाएँ।",
  "The foundation intends to explore partnerships with trainers, community groups and relevant organisations to develop inclusive and respectful initiatives.":
    "फाउंडेशन समावेशी और सम्मानजनक पहलों के विकास के लिए प्रशिक्षकों, सामुदायिक समूहों और संबंधित संगठनों के साथ साझेदारी की संभावनाएँ तलाशना चाहता है।",
  "Exploring community-focused support initiatives that promote dignity, inclusion and social well-being.":
    "गरिमा, समावेशन और सामाजिक कल्याण को बढ़ावा देने वाली समुदाय-केंद्रित सहयोग पहलों की संभावनाएँ तलाशना।",
  "Positive social change starts with understanding community needs and working together responsibly.":
    "सकारात्मक सामाजिक बदलाव की शुरुआत समुदाय की ज़रूरतों को समझने और जिम्मेदारी से मिलकर काम करने से होती है।",
  "Encourage community participation and social responsibility.": "सामुदायिक सहभागिता और सामाजिक जिम्मेदारी को प्रोत्साहित करना।",
  "Promote awareness of social welfare resources.": "समाज कल्याण संसाधनों के प्रति जागरूकता बढ़ाना।",
  "Explore support initiatives for vulnerable communities.": "कमज़ोर समुदायों के लिए सहयोग पहलों की संभावनाएँ तलाशना।",
  "Encourage collaboration with organisations working towards public welfare.": "जनकल्याण के लिए काम करने वाले संगठनों के साथ सहयोग को प्रोत्साहित करना।",
  "Explore disaster-relief and inclusive community support for older people, people with disabilities and people in need, excluding housing from this social-services focus.": "आवास को इस सामाजिक सेवा क्षेत्र से बाहर रखते हुए, आपदा राहत तथा बुज़ुर्गों, दिव्यांगजनों और ज़रूरतमंद लोगों के लिए समावेशी सामुदायिक सहयोग की संभावनाएँ तलाशना।",
  "Community awareness and participation initiatives.": "सामुदायिक जागरूकता और सहभागिता की पहल।",
  "Information-sharing about available social welfare resources.": "उपलब्ध समाज कल्याण संसाधनों की जानकारी साझा करना।",
  "Proposed community development activities.": "प्रस्तावित सामुदायिक विकास गतिविधियाँ।",
  "Exploration of partnerships for responsible relief and support initiatives.": "जिम्मेदार राहत और सहयोग पहलों के लिए साझेदारी की संभावनाएँ तलाशना।",
  "Explore disaster preparedness and relief initiatives with credible partners and relevant authorities, subject to available resources and applicable permissions.": "उपलब्ध संसाधनों और लागू अनुमतियों के अधीन विश्वसनीय साझेदारों और संबंधित अधिकारियों के साथ आपदा तैयारी और राहत पहलों की संभावनाएँ तलाशना।",
  "Explore community support for older people, people with disabilities and people in need; housing-related activities are outside this focus area.": "बुज़ुर्गों, दिव्यांगजनों और ज़रूरतमंद लोगों के लिए सामुदायिक सहयोग की संभावनाएँ तलाशना; आवास संबंधी गतिविधियाँ इस कार्यक्षेत्र से बाहर हैं।",
  "Underserved and vulnerable communities.": "वंचित और कमज़ोर समुदाय।",
  "Families seeking information about social welfare resources.": "समाज कल्याण संसाधनों की जानकारी चाहने वाले परिवार।",
  "Community groups interested in collaborative development.": "सहयोगात्मक विकास में रुचि रखने वाले सामुदायिक समूह।",
  "The foundation aims to understand local needs, identify credible partners and develop initiatives based on available resources, legal requirements and community priorities.":
    "फाउंडेशन स्थानीय ज़रूरतों को समझने, विश्वसनीय साझेदारों की पहचान करने और उपलब्ध संसाधनों, कानूनी आवश्यकताओं तथा सामुदायिक प्राथमिकताओं के आधार पर पहल विकसित करने का प्रयास करेगा।",
  "Planned Programme": "नियोजित कार्यक्रम",
  "Explore Our Objectives": "हमारे उद्देश्यों को जानें",
  "About this focus area": "इस कार्यक्षेत्र के बारे में",
  "Our objectives": "हमारे उद्देश्य",
  "What We Aim to Work Towards": "हम किन लक्ष्यों की दिशा में काम करना चाहते हैं",
  "These objectives describe the intended direction of this programme, not completed outcomes.":
    "ये उद्देश्य इस कार्यक्रम की प्रस्तावित दिशा बताते हैं, पूर्ण हो चुके परिणाम नहीं।",
  "OBJECTIVE ": "उद्देश्य ",
  "Activities are indicative and subject to planning, resources, partnerships and applicable approvals.":
    "गतिविधियाँ सांकेतिक हैं और योजना, संसाधनों, साझेदारियों तथा लागू अनुमतियों पर निर्भर हैं।",
  "Intended reach": "लक्षित समुदाय",
  "The groups listed here represent the intended focus of the programme. They are not a record of current beneficiaries.":
    "यहाँ सूचीबद्ध समूह कार्यक्रम का प्रस्तावित लक्ष्य दर्शाते हैं। यह वर्तमान लाभार्थियों का रिकॉर्ड नहीं है।",
  "Our commitment": "हमारी प्रतिबद्धता",
  "We aim to develop initiatives with care, transparency and respect for the communities they are intended to serve. Programme activities will be undertaken only when the necessary planning, resources and requirements are in place.":
    "हम जिन समुदायों की सेवा करना चाहते हैं, उनके प्रति संवेदनशीलता, पारदर्शिता और सम्मान के साथ पहल विकसित करने का प्रयास करते हैं। कार्यक्रम गतिविधियाँ आवश्यक योजना, संसाधन और शर्तें पूरी होने पर ही शुरू की जाएँगी।",
  "Working together": "मिलकर काम करना",
  "Explore more": "और जानें",
  "Other Focus Areas": "अन्य कार्यक्षेत्र",
  "View All Programmes": "सभी कार्यक्रम देखें",
  "Stay connected": "जुड़े रहें",
  "Show slide": "स्लाइड दिखाएँ",
  "Healthcare & Well-being programme": "स्वास्थ्य सेवा और कल्याण कार्यक्रम",
  "Education & Learning programme": "शिक्षा और सीखने का कार्यक्रम",
  "Child Welfare & Development programme": "बाल कल्याण और विकास कार्यक्रम",
  "Women's Welfare & Empowerment programme": "महिला कल्याण और सशक्तिकरण कार्यक्रम",
  "Community Development & Social Services programme": "सामुदायिक विकास और सामाजिक सेवा कार्यक्रम",
  "Care begins with awareness.": "देखभाल की शुरुआत जागरूकता से होती है।",
  "Reliable information. Qualified care. Healthier communities.": "विश्वसनीय जानकारी। योग्य देखभाल। स्वस्थ समुदाय।",
  "Health information can help people make informed choices.": "स्वास्थ्य संबंधी जानकारी लोगों को सोच-समझकर निर्णय लेने में मदद कर सकती है।",
  "Health initiatives need qualified partners.": "स्वास्थ्य संबंधी पहलों के लिए योग्य साझेदार ज़रूरी हैं।",
  "Every learner deserves room to grow.": "हर विद्यार्थी को आगे बढ़ने का अवसर मिलना चाहिए।",
  "Child safety comes first.": "बच्चों की सुरक्षा सर्वोपरि है।",
  "Respect, dignity and opportunity belong together.": "सम्मान, गरिमा और अवसर साथ-साथ चलते हैं।",
  "Community work starts by listening.": "सामुदायिक कार्य की शुरुआत सुनने से होती है।",
  "Small steps towards healthier communities.": "स्वस्थ समुदायों की ओर छोटे कदम।",
  "A look at the people, knowledge and partnerships that can support community well-being.": "लोगों, ज्ञान और साझेदारियों की एक झलक, जो सामुदायिक कल्याण में सहयोग कर सकते हैं।",
  "Awareness, information and trusted support.": "जागरूकता, जानकारी और विश्वसनीय सहयोग।",
  "Who this work hopes to support": "यह कार्य किन लोगों को सहयोग देना चाहता है",
  "Healthcare professional speaking with a patient": "मरीज़ से बात करते स्वास्थ्य पेशेवर",
  "Medical professional preparing healthcare resources": "स्वास्थ्य संसाधन तैयार करते चिकित्सा पेशेवर",
  "COMMUNITY HEALTH": "सामुदायिक स्वास्थ्य",
  "HEALTH AWARENESS": "स्वास्थ्य जागरूकता",
  "Doctor speaking with a patient in a clinic": "क्लिनिक में मरीज़ से बात करते डॉक्टर",
  "Healthcare worker supporting community health": "सामुदायिक स्वास्थ्य में सहयोग करते स्वास्थ्यकर्मी",
  "Healthcare professional preparing for a consultation": "परामर्श की तैयारी करते स्वास्थ्य पेशेवर",
  "PATIENT CARE": "मरीज़ की देखभाल",
  "HEALTH EDUCATION": "स्वास्थ्य शिक्षा",
  "PROFESSIONAL SUPPORT": "पेशेवर सहयोग",
  "Learning grows through opportunity.": "अवसरों से सीखने का विकास होता है।",
  "Curiosity, learning and practical skills for every learner.": "हर विद्यार्थी के लिए जिज्ञासा, शिक्षा और व्यावहारिक कौशल।",
  "Learning opens paths to opportunity and confidence.": "सीखना अवसर और आत्मविश्वास के रास्ते खोलता है।",
  "Curiosity is where learning begins.": "जिज्ञासा से ही सीखने की शुरुआत होती है।",
  "Learning spaces can encourage curiosity, confidence and new possibilities.": "शिक्षा के स्थान जिज्ञासा, आत्मविश्वास और नई संभावनाओं को प्रोत्साहित कर सकते हैं।",
  "Building confidence through learning.": "सीखने से आत्मविश्वास का निर्माण।",
  "Who learning initiatives hope to reach": "शिक्षा की पहलें किन लोगों तक पहुँचना चाहती हैं",
  "Students learning together in a classroom": "कक्षा में साथ सीखते विद्यार्थी",
  "Books and learning materials arranged on a table": "मेज़ पर रखी किताबें और शैक्षिक सामग्री",
  "LEARNING TOGETHER": "मिलकर सीखना",
  "KNOWLEDGE & SKILLS": "ज्ञान और कौशल",
  "Students learning together at a table": "मेज़ पर साथ सीखते विद्यार्थी",
  "A welcoming library for study and discovery": "अध्ययन और खोज के लिए एक स्वागतपूर्ण पुस्तकालय",
  "SHARED LEARNING": "साझा शिक्षा",
  "NEW POSSIBILITIES": "नई संभावनाएँ",
  "ROOM TO DISCOVER": "खोज के लिए जगह",
  "Every child deserves the chance to thrive.": "हर बच्चे को आगे बढ़ने का अवसर मिलना चाहिए।",
  "Safety, dignity and care at the heart of every decision.": "हर निर्णय के केंद्र में सुरक्षा, गरिमा और देखभाल।",
  "Children thrive when safety, care and opportunity grow together.": "जब सुरक्षा, देखभाल और अवसर साथ बढ़ते हैं, तब बच्चे फलते-फूलते हैं।",
  "Every child deserves room to grow.": "हर बच्चे को आगे बढ़ने के लिए जगह मिलनी चाहिए।",
  "Safe, supportive environments help children learn, develop and feel valued.": "सुरक्षित और सहयोगपूर्ण वातावरण बच्चों को सीखने, विकसित होने और सम्मानित महसूस करने में मदद करता है।",
  "Care, safety and positive development.": "देखभाल, सुरक्षा और सकारात्मक विकास।",
  "Children and the people who care for them": "बच्चे और उनकी देखभाल करने वाले लोग",
  "Children sharing a positive moment together": "साथ खुशी का पल बाँटते बच्चे",
  "Children taking part in a group activity": "समूह गतिविधि में भाग लेते बच्चे",
  "CHILD DEVELOPMENT": "बाल विकास",
  "SAFE SPACES": "सुरक्षित स्थान",
  "Child enjoying a playful outdoor moment": "बाहर खेलते हुए आनंदित बच्चा",
  "Children sharing a positive moment": "खुशी का पल बाँटते बच्चे",
  "ROOM TO GROW": "विकास के लिए जगह",
  "CARE & CONNECTION": "देखभाल और जुड़ाव",
  "Opportunity grows when women are supported.": "सहयोग मिलने पर महिलाओं के अवसर बढ़ते हैं।",
  "Skills and support can help unlock new opportunities.": "कौशल और सहयोग नए अवसर खोलने में मदद कर सकते हैं।",
  "Opportunity grows when women have knowledge, skills and support.": "महिलाओं के पास ज्ञान, कौशल और सहयोग होने पर अवसर बढ़ते हैं।",
  "When women thrive, communities grow.": "महिलाएँ आगे बढ़ती हैं, तो समुदाय भी बढ़ते हैं।",
  "Knowledge, skills and supportive networks can open new possibilities.": "ज्ञान, कौशल और सहयोगी नेटवर्क नई संभावनाएँ खोल सकते हैं।",
  "Creating space for learning and participation.": "सीखने और सहभागिता के लिए अवसर बनाना।",
  "Women and communities at the heart of this work": "इस कार्य के केंद्र में महिलाएँ और समुदाय",
  "Women collaborating in a community group": "सामुदायिक समूह में सहयोग करती महिलाएँ",
  "Woman looking confidently towards the camera": "आत्मविश्वास से कैमरे की ओर देखती महिला",
  "COMMUNITY & CONNECTION": "समुदाय और जुड़ाव",
  "DIGNITY & OPPORTUNITY": "गरिमा और अवसर",
  "Woman sharing her ideas in a professional setting": "पेशेवर माहौल में अपने विचार साझा करती महिला",
  "Confident woman looking towards the camera": "आत्मविश्वास से कैमरे की ओर देखती महिला",
  "Portrait of a woman": "महिला का चित्र",
  "VOICE & LEADERSHIP": "आवाज़ और नेतृत्व",
  DIGNITY: "गरिमा",
  OPPORTUNITY: "अवसर",
  "Strong communities grow together.": "मजबूत समुदाय मिलकर आगे बढ़ते हैं।",
  "Listen first. Build partnerships. Strengthen communities.": "पहले सुनें। साझेदारी बनाएँ। समुदायों को मजबूत करें।",
  "Strong communities grow when people are heard and included.": "जब लोगों की बात सुनी जाती है और उन्हें शामिल किया जाता है, तब समुदाय मजबूत बनते हैं।",
  "Change grows from community.": "बदलाव समुदाय से उभरता है।",
  "Listening, inclusion and collaboration can help communities shape meaningful support.": "सुनना, समावेश और सहयोग समुदायों को सार्थक सहयोग विकसित करने में मदद कर सकते हैं।",
  "Listening, connecting and working together.": "सुनना, जुड़ना और मिलकर काम करना।",
  "Communities and people seeking support": "सहयोग चाहने वाले समुदाय और लोग",
  "Community volunteers working together": "मिलकर काम करते सामुदायिक स्वयंसेवक",
  "People discussing a community project": "सामुदायिक परियोजना पर चर्चा करते लोग",
  "COMMUNITY ACTION": "सामुदायिक कार्रवाई",
  "SHARED PURPOSE": "साझा उद्देश्य",
  "Community members gathering outdoors": "बाहर एकत्रित सामुदायिक सदस्य",
  "People connecting and supporting each other": "एक-दूसरे से जुड़ते और सहयोग करते लोग",
  "Volunteers helping with a community activity": "सामुदायिक गतिविधि में मदद करते स्वयंसेवक",
  "COMMUNITY FIRST": "समुदाय सर्वोपरि",
  CONNECTION: "जुड़ाव",
  "SHARED ACTION": "साझा प्रयास",
  "Would You Like to Know More?": "क्या आप और जानना चाहेंगे?",
  "Contact Aman Mithila Seva Foundation to discuss its purpose and proposed areas of work.":
    "अमन मिथिला सेवा फाउंडेशन के उद्देश्य और प्रस्तावित कार्यक्षेत्रों पर चर्चा करने के लिए संपर्क करें।",
  "Community First": "समुदाय सर्वोपरि",
  "Understand community needs and develop initiatives around real priorities.": "सामुदायिक ज़रूरतों को समझें और वास्तविक प्राथमिकताओं के आधार पर पहल विकसित करें।",
  "Awareness & Opportunity": "जागरूकता और अवसर",
  "Encourage access to knowledge, information and opportunities.": "ज्ञान, जानकारी और अवसरों तक पहुँच को प्रोत्साहित करें।",
  "Inclusive Development": "समावेशी विकास",
  "Explore ways to support dignity, participation and well-being across communities.": "समुदायों में गरिमा, सहभागिता और कल्याण को बढ़ावा देने के उपाय तलाशें।",
  "People collaborating in a community setting": "सामुदायिक परिवेश में सहयोग करते लोग",
  "A group working together around a table": "मेज़ के चारों ओर मिलकर काम करता समूह",
  "Volunteers participating in community work": "सामुदायिक कार्य में भाग लेते स्वयंसेवक",
  "Shared Purpose": "साझा उद्देश्य",
  "Working Together": "मिलकर काम करना",
  "Collective Action": "सामूहिक प्रयास",
  "Building stronger communities together": "मिलकर मजबूत समुदाय बनाना",
  "Creating possibilities through collaboration": "सहयोग से नई संभावनाएँ बनाना",
  "Every contribution can create an opportunity": "हर योगदान एक अवसर बना सकता है",
  "Healthcare professional supporting a patient": "मरीज़ को सहयोग देते स्वास्थ्य पेशेवर",
  "Children participating in a group activity": "समूह गतिविधि में भाग लेते बच्चे",
  "People participating in a community initiative": "सामुदायिक पहल में भाग लेते लोग",
  "Learning & Education": "सीखना और शिक्षा",
  "Creating pathways to knowledge and opportunity": "ज्ञान और अवसर तक पहुँच के रास्ते बनाना",
  "Health & Well-being": "स्वास्थ्य और कल्याण",
  "Encouraging awareness and access to care": "जागरूकता और देखभाल तक पहुँच को प्रोत्साहित करना",
  "Supporting a nurturing environment for children": "बच्चों के लिए पोषणकारी वातावरण को सहयोग देना",
  "Community Support": "सामुदायिक सहयोग",
  "Encouraging participation and collective progress": "सहभागिता और सामूहिक प्रगति को प्रोत्साहित करना",
  "Working Towards a More": "अधिक समावेशी",
  "Inclusive Tomorrow": "भविष्य की दिशा में",
  "We aim to contribute to social well-being through proposed initiatives in healthcare, education, child welfare, women's welfare and community development.":
    "हम स्वास्थ्य सेवा, शिक्षा, बाल कल्याण, महिला कल्याण और सामुदायिक विकास की प्रस्तावित पहलों के माध्यम से सामाजिक कल्याण में योगदान देना चाहते हैं।",
  "Explore Focus Areas": "कार्यक्षेत्र देखें",
  "Get in Touch": "संपर्क करें",
  "Programme areas are planned and under development.": "कार्यक्रम क्षेत्रों की योजना और विकास जारी है।",
  "Community portrait": "समुदाय का चित्र",
  "A vision rooted in people, participation and shared progress.": "लोगों, सहभागिता और साझा प्रगति में निहित दृष्टि।",
  "People First": "लोग सर्वोपरि",
  "Our guiding approach": "हमारा मार्गदर्शक दृष्टिकोण",
  "Illustrative imagery": "सांकेतिक चित्र",
  "Our Approach": "हमारा दृष्टिकोण",
  "Social development begins with": "सामाजिक विकास की शुरुआत होती है",
  "understanding people.": "लोगों को समझने से।",
  "Aman Mithila Seva Foundation aims to work towards social development by exploring initiatives that address important community needs.":
    "अमन मिथिला सेवा फाउंडेशन समुदाय की महत्वपूर्ण ज़रूरतों को पूरा करने वाली पहलों की संभावनाएँ तलाशकर सामाजिक विकास की दिशा में काम करना चाहता है।",
  "Our proposed focus areas reflect a commitment to education, health awareness, child welfare, women's well-being and community support. Activities will be developed responsibly, based on available resources, partnerships and applicable requirements.":
    "हमारे प्रस्तावित कार्यक्षेत्र शिक्षा, स्वास्थ्य जागरूकता, बाल कल्याण, महिला कल्याण और सामुदायिक सहयोग के प्रति हमारी प्रतिबद्धता दर्शाते हैं। गतिविधियाँ उपलब्ध संसाधनों, साझेदारियों और लागू आवश्यकताओं के आधार पर जिम्मेदारी से विकसित की जाएँगी।",
  "Purpose with responsibility": "जिम्मेदारी के साथ उद्देश्य",
  "Our Areas of Interest": "हमारी रुचि के क्षेत्र",
  "Every community has a story worth supporting.": "हर समुदाय की एक कहानी है, जिसे सहयोग मिलना चाहिए।",
  "Our proposed work spans different aspects of social well-being. Explore the themes that shape our approach.":
    "हमारा प्रस्तावित कार्य सामाजिक कल्याण के विभिन्न पहलुओं को समेटता है। हमारे दृष्टिकोण को आकार देने वाले विषयों को जानें।",
  "A shared vision for progress": "प्रगति के लिए साझा दृष्टि",
  "Illustrative imagery · Swipe or use the arrows to explore": "सांकेतिक चित्र · देखने के लिए स्वाइप करें या तीरों का उपयोग करें",
  "Areas Where We Aim to": "वे क्षेत्र जहाँ हम",
  "Make a Difference": "बदलाव लाना चाहते हैं",
  "Explore the objectives and proposed activities of each focus area.": "हर कार्यक्षेत्र के उद्देश्यों और प्रस्तावित गतिविधियों को जानें।",
  "These are proposed focus areas. Programme activities and implementation will depend on planning, resources and applicable requirements.":
    "ये प्रस्तावित कार्यक्षेत्र हैं। कार्यक्रम गतिविधियाँ और उनका कार्यान्वयन योजना, संसाधनों और लागू आवश्यकताओं पर निर्भर करेगा।",
  "Our Principles": "हमारे सिद्धांत",
  "How We Aim to Serve Communities": "हम समुदायों की सेवा कैसे करना चाहते हैं",
  "People discussing ideas and working together": "विचारों पर चर्चा और मिलकर काम करते लोग",
  "Purposeful action": "उद्देश्यपूर्ण प्रयास",
  "Guided by care, accountability and respect.": "देखभाल, जवाबदेही और सम्मान से प्रेरित।",
  "Clear Objectives": "स्पष्ट उद्देश्य",
  "Define meaningful objectives and establish clear responsibilities for proposed activities.": "सार्थक उद्देश्य तय करें और प्रस्तावित गतिविधियों के लिए स्पष्ट जिम्मेदारियाँ निर्धारित करें।",
  "Responsible Implementation": "जिम्मेदार कार्यान्वयन",
  "Respect applicable laws, regulations and the practical requirements of each initiative.": "लागू कानूनों, नियमों और हर पहल की व्यावहारिक आवश्यकताओं का सम्मान करें।",
  "Transparent Communication": "पारदर्शी संवाद",
  "Encourage open communication, appropriate documentation and accountable processes.": "खुले संवाद, उचित दस्तावेज़ीकरण और जवाबदेह प्रक्रियाओं को प्रोत्साहित करें।",
  "Thoughtful Review": "विचारपूर्ण समीक्षा",
  "Review plans, available resources and relevant considerations before making commitments.": "प्रतिबद्धता जताने से पहले योजनाओं, उपलब्ध संसाधनों और प्रासंगिक पहलुओं की समीक्षा करें।",
  "What Guides Us": "हमारा मार्गदर्शन क्या करता है",
  "The Values Behind Our Vision": "हमारी दृष्टि के पीछे के मूल्य",
  "Interested in Supporting Our": "हमारे उद्देश्य को सहयोग देने में",
  "Purpose?": "रुचि है?",
  "We welcome conversations with individuals, institutions and organisations interested in responsible social development.":
    "जिम्मेदार सामाजिक विकास में रुचि रखने वाले व्यक्तियों, संस्थानों और संगठनों से बातचीत का स्वागत है।",
  "Contact the Foundation": "फाउंडेशन से संपर्क करें",
  "Previous image": "पिछली तस्वीर",
  "Next image": "अगली तस्वीर",
  "Show image": "तस्वीर दिखाएँ",
  "ABOUT OUR FOUNDATION": "हमारे फाउंडेशन के बारे में",
  "A purpose rooted in": "एक उद्देश्य, जिसकी जड़ें हैं",
  "service and humanity.": "सेवा और मानवता में।",
  "We believe in a society where every individual deserves dignity, opportunity and access to support. Our foundation is committed to working towards that vision through social welfare and community development.":
    "हम ऐसे समाज में विश्वास करते हैं जहाँ हर व्यक्ति को गरिमा, अवसर और सहयोग मिले। हमारा फाउंडेशन समाज कल्याण और सामुदायिक विकास के माध्यम से इस दृष्टि की दिशा में काम करने के लिए प्रतिबद्ध है।",
  "ROOTED IN PURPOSE. DRIVEN BY SERVICE.": "उद्देश्य से जुड़े। सेवा से प्रेरित।",
  "Service with purpose": "उद्देश्यपूर्ण सेवा",
  "AMAN MITHILA SEVA FOUNDATION": "अमन मिथिला सेवा फाउंडेशन",
  "Together, we grow.": "मिलकर हम आगे बढ़ते हैं।",
  "OUR STORY": "हमारी कहानी",
  "Inspired by our roots.": "अपनी जड़ों से प्रेरित।",
  "Committed to society.": "समाज के प्रति प्रतिबद्ध।",
  "Aman Mithila Seva Foundation is a Section 8 non-profit organization based in New Delhi, India. Its identity reflects a commitment to social welfare and the development of communities.":
    "अमन मिथिला सेवा फाउंडेशन नई दिल्ली, भारत में स्थित एक सेक्शन 8 गैर-लाभकारी संगठन है। इसकी पहचान समाज कल्याण और समुदायों के विकास के प्रति प्रतिबद्धता दर्शाती है।",
  "The foundation draws cultural inspiration from Mithila, a region known for its artistic heritage, traditions and strong sense of community.":
    "फाउंडेशन मिथिला से सांस्कृतिक प्रेरणा लेता है, जो अपनी कलात्मक विरासत, परंपराओं और मजबूत सामुदायिक भावना के लिए प्रसिद्ध है।",
  "With a wider vision of serving communities across India, the foundation focuses on healthcare, education, child welfare, women's welfare and other social services.":
    "भारत भर के समुदायों की सेवा की व्यापक दृष्टि के साथ, फाउंडेशन स्वास्थ्य सेवा, शिक्षा, बाल कल्याण, महिला कल्याण और अन्य सामाजिक सेवाओं पर ध्यान देता है।",
  "Meaningful progress begins with care, responsibility and collective effort.": "सार्थक प्रगति देखभाल, जिम्मेदारी और सामूहिक प्रयास से शुरू होती है।",
  "ORGANIZATION PROFILE": "संगठन का परिचय",
  "The foundation.": "फाउंडेशन।",
  "By the details.": "तथ्यों के साथ।",
  "An overview of the foundation's organizational identity and registered information.": "फाउंडेशन की संगठनात्मक पहचान और पंजीकृत जानकारी का संक्षिप्त परिचय।",
  "Established with a purpose.": "एक उद्देश्य के साथ स्थापित।",
  "Legal Name": "कानूनी नाम",
  "Organization Type": "संगठन का प्रकार",
  "Section 8 company limited by guarantee, without share capital": "गारंटी द्वारा सीमित, शेयर पूँजी रहित सेक्शन 8 कंपनी",
  "Incorporation Date": "स्थापना की तारीख",
  "Corporate Identity Number": "कॉर्पोरेट पहचान संख्या",
  "Area of Operation": "कार्य क्षेत्र",
  "Whole of India": "सम्पूर्ण भारत",
  "Member Guarantee": "सदस्य की गारंटी",
  "Up to INR 10,000 per member in the event of winding up": "समापन की स्थिति में प्रति सदस्य अधिकतम ₹10,000",
  "Under its Memorandum of Association, the foundation's income and property must be applied solely towards its stated objects and may not be distributed to members as profit.":
    "इसके संस्था-पत्र के अनुसार, फाउंडेशन की आय और संपत्ति का उपयोग केवल घोषित उद्देश्यों के लिए किया जाएगा और इसे सदस्यों में लाभ के रूप में वितरित नहीं किया जा सकता।",
  "OUR PURPOSE": "हमारा उद्देश्य",
  "A vision for tomorrow.": "कल के लिए एक दृष्टि।",
  "A mission for today.": "आज के लिए एक मिशन।",
  "Our purpose is grounded in the belief that every individual deserves dignity, opportunity and support.": "हमारा उद्देश्य इस विश्वास पर आधारित है कि हर व्यक्ति गरिमा, अवसर और सहयोग का हकदार है।",
  "OUR VISION": "हमारी दृष्टि",
  "A society where opportunity and dignity are accessible to all.": "ऐसा समाज जहाँ सभी को अवसर और गरिमा सुलभ हों।",
  "To work towards an inclusive and supportive society that values well-being, education, equal opportunity and social progress.":
    "ऐसे समावेशी और सहयोगपूर्ण समाज की दिशा में काम करना जो कल्याण, शिक्षा, समान अवसर और सामाजिक प्रगति को महत्व देता हो।",
  "OUR MISSION": "हमारा मिशन",
  "Working towards positive social development through service.": "सेवा के माध्यम से सकारात्मक सामाजिक विकास की दिशा में काम करना।",
  "To pursue social welfare initiatives in healthcare, education, child welfare, women's welfare and other areas of community support.":
    "स्वास्थ्य सेवा, शिक्षा, बाल कल्याण, महिला कल्याण और सामुदायिक सहयोग के अन्य क्षेत्रों में समाज कल्याण की पहल करना।",
  "OUR OBJECTIVES": "हमारे उद्देश्य",
  "Turning our purpose into meaningful action.": "अपने उद्देश्य को सार्थक कार्य में बदलना।",
  "The foundation's objectives cover several interconnected areas of social welfare and community development.": "फाउंडेशन के उद्देश्य समाज कल्याण और सामुदायिक विकास के कई परस्पर जुड़े क्षेत्रों को समेटते हैं।",
  "Promote healthcare services and awareness, including prevention, maternal and child health, nutrition and sanitation.": "रोकथाम, मातृ एवं शिशु स्वास्थ्य, पोषण और स्वच्छता सहित स्वास्थ्य सेवाओं और जागरूकता को बढ़ावा देना।",
  "Support education, literacy, scholarships, skills training and preservation of Mithila's language, art and culture.": "शिक्षा, साक्षरता, छात्रवृत्ति, कौशल प्रशिक्षण तथा मिथिला की भाषा, कला और संस्कृति के संरक्षण में सहयोग देना।",
  "Promote children's welfare, protection, education and development, including action against child labour and child marriage.": "बाल श्रम और बाल विवाह के विरुद्ध कार्रवाई सहित बच्चों के कल्याण, संरक्षण, शिक्षा और विकास को बढ़ावा देना।",
  "Promote women's equality and welfare through skills, livelihoods, self-help groups and awareness.": "कौशल, आजीविका, स्वयं सहायता समूहों और जागरूकता के माध्यम से महिला समानता और कल्याण को बढ़ावा देना।",
  "Carry out social services excluding housing, including disaster relief and support for older people, people with disabilities and people in need.":
    "आवास को छोड़कर सामाजिक सेवाएँ प्रदान करना, जिनमें आपदा राहत तथा बुज़ुर्गों, दिव्यांगजनों और ज़रूरतमंद लोगों को सहयोग देना शामिल है।",
  "OUR FOCUS AREAS": "हमारे कार्यक्षेत्र",
  "Where our purpose": "जहाँ हमारा उद्देश्य",
  "meets community needs.": "सामुदायिक ज़रूरतों से मिलता है।",
  "Our areas of focus reflect important social priorities and the foundation's intended contribution to community welfare.": "हमारे कार्यक्षेत्र महत्वपूर्ण सामाजिक प्राथमिकताओं और सामुदायिक कल्याण में फाउंडेशन के प्रस्तावित योगदान को दर्शाते हैं।",
  "Five areas of focus. One shared commitment to a better society.": "पाँच कार्यक्षेत्र। बेहतर समाज के लिए एक साझा प्रतिबद्धता।",
  "HEALTH & WELL-BEING": "स्वास्थ्य और कल्याण",
  "KNOWLEDGE & OPPORTUNITY": "ज्ञान और अवसर",
  "CHILDREN & FUTURE": "बच्चे और भविष्य",
  "EQUALITY & EMPOWERMENT": "समानता और सशक्तिकरण",
  "COMMUNITY & CARE": "समुदाय और देखभाल",
  "Promoting healthcare services and awareness through health camps, maternal and child care, nutrition, sanitation and disease prevention.":
    "स्वास्थ्य शिविरों, मातृ एवं शिशु देखभाल, पोषण, स्वच्छता और रोग निवारण के माध्यम से स्वास्थ्य सेवाओं और जागरूकता को बढ़ावा देना।",
  "Supporting literacy, scholarships, digital learning, vocational skills and preservation of Mithila's language, art and culture.":
    "साक्षरता, छात्रवृत्ति, डिजिटल शिक्षा, व्यावसायिक कौशल और मिथिला की भाषा, कला और संस्कृति के संरक्षण में सहयोग देना।",
  "Promoting children's protection, education, nutrition and development, including prevention of child labour and child marriage.":
    "बाल श्रम और बाल विवाह की रोकथाम सहित बच्चों के संरक्षण, शिक्षा, पोषण और विकास को बढ़ावा देना।",
  "Encouraging equality, skills, livelihoods, self-help groups and legal and health awareness.": "समानता, कौशल, आजीविका, स्वयं सहायता समूहों तथा कानूनी और स्वास्थ्य जागरूकता को प्रोत्साहित करना।",
  "Supporting disaster relief, older people, people with disabilities and communities in need through social services.":
    "सामाजिक सेवाओं के माध्यम से आपदा राहत, बुज़ुर्गों, दिव्यांगजनों और ज़रूरतमंद समुदायों को सहयोग देना।",
  "Explore this area": "इस क्षेत्र को जानें",
  "OUR LEADERSHIP": "हमारा नेतृत्व",
  "Guided by responsibility.": "जिम्मेदारी से मार्गदर्शित।",
  "United by purpose.": "उद्देश्य से एकजुट।",
  "Meet the first directors named in the company's Articles of Association.": "कंपनी के संस्था-अंतर्नियमों में नामित प्रथम निदेशकों से मिलें।",
  "First Director": "प्रथम निदेशक",
  "Director of Aman Mithila Seva Foundation": "अमन मिथिला सेवा फाउंडेशन के निदेशक",
  "Official photographs and biographies can be added after approval from the directors.": "निदेशकों की स्वीकृति के बाद आधिकारिक तस्वीरें और जीवन-परिचय जोड़े जा सकते हैं।",
  "OUR CORE VALUES": "हमारे मूल मूल्य",
  "What guides us.": "हमारा मार्गदर्शन क्या करता है।",
  "What defines us.": "हमारी पहचान क्या है।",
  "Our values shape the way we approach people, communities and our responsibility towards society.": "हमारे मूल्य लोगों, समुदायों और समाज के प्रति हमारी जिम्मेदारी निभाने के तरीके को आकार देते हैं।",
  Compassion: "करुणा",
  "Approaching social welfare with empathy, care and respect for people.": "लोगों के प्रति सहानुभूति, देखभाल और सम्मान के साथ समाज कल्याण के लिए काम करना।",
  Integrity: "ईमानदारी",
  "Valuing honesty, accountability and responsible organizational conduct.": "ईमानदारी, जवाबदेही और जिम्मेदार संगठनात्मक आचरण को महत्व देना।",
  Inclusion: "समावेशन",
  "Respecting people and communities from different backgrounds.": "विभिन्न पृष्ठभूमियों के लोगों और समुदायों का सम्मान करना।",
  Service: "सेवा",
  "Keeping community welfare and social responsibility at the centre of our purpose.": "सामुदायिक कल्याण और सामाजिक जिम्मेदारी को अपने उद्देश्य के केंद्र में रखना।",
  Learning: "सीखना",
  "Encouraging knowledge, awareness and continuous improvement.": "ज्ञान, जागरूकता और निरंतर सुधार को प्रोत्साहित करना।",
  Dignity: "गरिमा",
  "Recognizing the value, rights and dignity of every individual.": "हर व्यक्ति के महत्व, अधिकारों और गरिमा को पहचानना।",
  "OUR GEOGRAPHIC SCOPE": "हमारा भौगोलिक कार्यक्षेत्र",
  "A vision that reaches": "एक दृष्टि जो पहुँचती है",
  "across India.": "पूरे भारत में।",
  "The foundation's stated area of operation is the whole of India. Its work is intended to contribute to social welfare and community development across the country.":
    "फाउंडेशन का घोषित कार्यक्षेत्र सम्पूर्ण भारत है। इसका कार्य देश भर में समाज कल्याण और सामुदायिक विकास में योगदान देने के लिए प्रस्तावित है।",
  "AREA OF OPERATION": "कार्य क्षेत्र",
  INDIA: "भारत",
  "Be part of a journey": "इस सफ़र का हिस्सा बनें",
  "built on service.": "जो सेवा पर आधारित है।",
  "Connect with Aman Mithila Seva Foundation to learn more about its purpose and explore opportunities for collaboration.":
    "अमन मिथिला सेवा फाउंडेशन के उद्देश्य जानने और सहयोग के अवसर तलाशने के लिए जुड़ें।",
  "Discover What We Do": "हमारे कार्य जानें",
  "Be Part of Positive Change": "सकारात्मक बदलाव का हिस्सा बनें",
  "Together, We Can Build a More Inclusive Tomorrow": "मिलकर अधिक समावेशी भविष्य बना सकते हैं",
  "Meaningful social change begins with people who care. Discover how you may be able to contribute to the objectives of Aman Mithila Seva Foundation.":
    "सार्थक सामाजिक बदलाव की शुरुआत संवेदनशील लोगों से होती है। जानें कि आप अमन मिथिला सेवा फाउंडेशन के उद्देश्यों में कैसे योगदान दे सकते हैं।",
  "Become a Volunteer": "स्वयंसेवक बनें",
  "People working together in a community setting": "सामुदायिक परिवेश में मिलकर काम करते लोग",
  "Participation. Partnership. Purpose.": "सहभागिता। साझेदारी। उद्देश्य।",
  "Ways to Participate": "सहभागिता के तरीके",
  "Find Your Way to Make a Difference": "बदलाव लाने का अपना रास्ता खोजें",
  "Whether you contribute your time, professional expertise or organisational support, every responsible contribution can help strengthen a shared mission.":
    "आप अपना समय, पेशेवर विशेषज्ञता या संगठनात्मक सहयोग दें—हर जिम्मेदार योगदान साझा मिशन को मजबूत कर सकता है।",
  "Volunteer With Us": "हमारे साथ स्वयंसेवा करें",
  "Explore ways to contribute your time, knowledge and skills to social welfare initiatives.": "समाज कल्याण की पहलों में अपना समय, ज्ञान और कौशल देने के तरीके जानें।",
  "Explore Volunteering": "स्वयंसेवा के अवसर जानें",
  "Build a Partnership": "साझेदारी बनाएँ",
  "Explore potential collaborations with organisations, institutions and community groups.": "संगठनों, संस्थानों और सामुदायिक समूहों के साथ संभावित सहयोग की संभावनाएँ तलाशें।",
  "Explore Partnerships": "साझेदारी के अवसर जानें",
  "Support Our Mission": "हमारे मिशन को सहयोग दें",
  "Learn about responsible ways to support the foundation and its proposed objectives.": "फाउंडेशन और उसके प्रस्तावित उद्देश्यों को जिम्मेदारी से सहयोग देने के तरीके जानें।",
  "Donation Information": "दान संबंधी जानकारी",
  "Children learning together": "साथ सीखते बच्चे",
  "Our Areas of Focus": "हमारे कार्यक्षेत्र",
  "Be Connected to Work That Matters": "ऐसे कार्य से जुड़ें जो मायने रखता है",
  "The foundation's objectives include working towards social welfare across India, with cultural roots in the Mithila region.":
    "फाउंडेशन के उद्देश्यों में मिथिला क्षेत्र की सांस्कृतिक जड़ों के साथ पूरे भारत में समाज कल्याण की दिशा में काम करना शामिल है।",
  "Education and learning opportunities": "शिक्षा और सीखने के अवसर",
  "Healthcare and wellbeing": "स्वास्थ्य सेवा और कल्याण",
  "Child welfare": "बाल कल्याण",
  "Women's welfare": "महिला कल्याण",
  "Other social services": "अन्य सामाजिक सेवाएँ",
  "These are focus areas and proposed objectives, not a representation of completed programmes.":
    "ये कार्यक्षेत्र और प्रस्तावित उद्देश्य हैं, पूर्ण हो चुके कार्यक्रमों का विवरण नहीं।",
  "How We Aim to Work": "हम किस प्रकार काम करना चाहते हैं",
  "Participation With Purpose": "उद्देश्यपूर्ण सहभागिता",
  "Start a Conversation": "बातचीत शुरू करें",
  "Have an Idea or Want to Collaborate?": "कोई विचार है या सहयोग करना चाहते हैं?",
  "Explore the available participation routes and learn more about the foundation.": "सहभागिता के उपलब्ध तरीकों को जानें और फाउंडेशन के बारे में अधिक जानकारी पाएँ।",
  "Visit Contact Page": "संपर्क पृष्ठ पर जाएँ",
  "Approach people and communities with dignity, empathy and respect.": "लोगों और समुदायों के साथ गरिमा, सहानुभूति और सम्मान से पेश आएँ।",
  "Communicate clearly about plans, responsibilities and verified activities.": "योजनाओं, जिम्मेदारियों और सत्यापित गतिविधियों के बारे में स्पष्ट संवाद करें।",
  "Encourage meaningful participation and responsible collaboration.": "सार्थक सहभागिता और जिम्मेदार सहयोग को प्रोत्साहित करें।",
  Transparency: "पारदर्शिता",
  "Shared Responsibility": "साझी जिम्मेदारी",
  "Stories, Ideas & Perspectives": "कहानियाँ, विचार और दृष्टिकोण",
  Foundation: "फाउंडेशन",
  "Women Welfare": "महिला कल्याण",
  "5 min read": "5 मिनट का पठन",
  "4 min read": "4 मिनट का पठन",
  "6 min read": "6 मिनट का पठन",
  "What we do": "हम क्या करते हैं",
  "Small steps.": "छोटे कदम।",
  "Meaningful change.": "सार्थक बदलाव।",
  "Our work focuses on areas that can help individuals, children and communities move towards a better future.":
    "हमारा कार्य उन क्षेत्रों पर केंद्रित है जो लोगों, बच्चों और समुदायों को बेहतर भविष्य की ओर बढ़ने में मदद कर सकते हैं।",
  "Learn about": "जानें",
  "Know More": "और जानें",
  "Promoting health awareness, nutrition and wellbeing for individuals and families.": "व्यक्तियों और परिवारों के लिए स्वास्थ्य जागरूकता, पोषण और कल्याण को बढ़ावा देना।",
  "Supporting access to learning opportunities and helping children build a brighter future.": "सीखने के अवसरों तक पहुँच में सहयोग और बच्चों के उज्ज्वल भविष्य का निर्माण।",
  "Encouraging safe environments, care and protection for children and vulnerable communities.": "बच्चों और कमज़ोर समुदायों के लिए सुरक्षित वातावरण, देखभाल और संरक्षण को प्रोत्साहित करना।",
  "Supporting community connection, inclusion and access to essential social services.": "सामुदायिक जुड़ाव, समावेशन और आवश्यक सामाजिक सेवाओं तक पहुँच को सहयोग देना।",
  "Supporting dignity, inclusion and opportunities for women and stronger communities.": "महिलाओं की गरिमा, समावेशन और अवसरों तथा मजबूत समुदायों को सहयोग देना।",
  "Be part of the change": "बदलाव का हिस्सा बनें",
  "Every contribution": "हर योगदान",
  "deserves transparency.": "पारदर्शिता का हकदार है।",
  "Meaningful change begins with compassion, commitment and collective effort. Explore the areas where Aman Mithila Seva Foundation aims to make a difference.":
    "सार्थक बदलाव की शुरुआत करुणा, प्रतिबद्धता और सामूहिक प्रयास से होती है। उन क्षेत्रों को जानें जहाँ अमन मिथिला सेवा फाउंडेशन बदलाव लाना चाहता है।",
  "Explore contribution details": "योगदान का विवरण जानें",
  "Together for good": "भलाई के लिए साथ",
  "Building stronger communities": "मजबूत समुदाय बनाना",
  "Support with purpose": "उद्देश्य के साथ सहयोग",
  "Help good work": "अच्छे कार्यों में मदद करें",
  "take root.": "उन्हें जड़ें जमाने दें।",
  "We believe every meaningful effort starts with a shared intention to make life better for others. Learn about our focus areas and stay connected with our work.":
    "हम मानते हैं कि हर सार्थक प्रयास दूसरों का जीवन बेहतर बनाने के साझा संकल्प से शुरू होता है। हमारे कार्यक्षेत्र जानें और हमारे काम से जुड़े रहें।",
  "Transparent communication and responsible engagement matter to us.": "पारदर्शी संवाद और जिम्मेदार सहभागिता हमारे लिए महत्वपूर्ण हैं।",
  "Contribution preview": "योगदान का पूर्वावलोकन",
  "Choose an amount": "राशि चुनें",
  "Enter a custom amount": "अपनी राशि दर्ज करें",
  "Custom amount (INR)": "अपनी राशि (भारतीय रुपये)",
  "Enter amount": "राशि दर्ज करें",
  "Contribution frequency preview": "योगदान की आवृत्ति का पूर्वावलोकन",
  "One-time": "एक बार",
  Monthly: "मासिक",
  "Your selection preview": "आपके चयन का पूर्वावलोकन",
  "Selected amount": "चुनी गई राशि",
  Frequency: "आवृत्ति",
  "This is an illustrative selection only. Online donations are not currently enabled. Please do not transfer funds to unofficial accounts or payment links.":
    "यह केवल एक उदाहरणात्मक चयन है। ऑनलाइन दान की सुविधा अभी उपलब्ध नहीं है। कृपया अनधिकृत खातों या भुगतान लिंक पर धन न भेजें।",
  "Donation facility coming soon": "दान की सुविधा जल्द उपलब्ध होगी",
  "More than financial support": "वित्तीय सहयोग से बढ़कर",
  "Support can take": "सहयोग के",
  "more than one form.": "कई रूप हो सकते हैं।",
  "Online donations are not enabled yet. In the meantime, learn about the foundation, explore volunteering, or connect with the team about a partnership.":
    "ऑनलाइन दान की सुविधा अभी चालू नहीं है। इस बीच, फाउंडेशन के बारे में जानें, स्वयंसेवा के अवसर देखें या साझेदारी के लिए टीम से संपर्क करें।",
  "Learn about the mission": "मिशन के बारे में जानें",
  "Understand the foundation's work and the communities it aims to support.": "फाउंडेशन के कार्य और जिन समुदायों को वह सहयोग देना चाहता है, उन्हें समझें।",
  "Explore the foundation": "फाउंडेशन के बारे में जानें",
  "Offer your time": "अपना समय दें",
  "Read about volunteering and consider sharing your time, skills, or experience.": "स्वयंसेवा के बारे में पढ़ें और अपना समय, कौशल या अनुभव साझा करने पर विचार करें।",
  "Volunteer with us": "हमारे साथ स्वयंसेवा करें",
  "Explore a partnership": "साझेदारी की संभावनाएँ जानें",
  "See how organisations and groups can connect with the foundation.": "जानें कि संगठन और समूह फाउंडेशन से कैसे जुड़ सकते हैं।",
  "View partnerships": "साझेदारियाँ देखें",
  "Trust & transparency": "विश्वास और पारदर्शिता",
  "Trust is built": "विश्वास बनता है",
  "through clarity.": "स्पष्टता से।",
  "We believe responsible community engagement begins with openness. We aim to communicate clearly about our work, objectives and official channels.":
    "हम मानते हैं कि जिम्मेदार सामुदायिक सहभागिता खुलेपन से शुरू होती है। हम अपने कार्य, उद्देश्यों और आधिकारिक माध्यमों के बारे में स्पष्ट संवाद करने का प्रयास करते हैं।",
  "Contact our team": "हमारी टीम से संपर्क करें",
  "Verify the organisation's official identity.": "संगठन की आधिकारिक पहचान सत्यापित करें।",
  "Review relevant registrations and permissions.": "संबंधित पंजीकरण और अनुमतियों की समीक्षा करें।",
  "Use only officially confirmed communication channels.": "केवल आधिकारिक रूप से पुष्टि किए गए संपर्क माध्यमों का उपयोग करें।",
  "Request and retain appropriate transaction records.": "लेन-देन के उचित रिकॉर्ड माँगें और सुरक्षित रखें।",
  "Change begins with": "बदलाव की शुरुआत",
  "coming together.": "मिलकर आने से होती है।",
  "Discover our foundation, understand our objectives and connect with us to learn more about our work.":
    "हमारे फाउंडेशन को जानें, उद्देश्यों को समझें और हमारे कार्य के बारे में अधिक जानने के लिए संपर्क करें।",
  "Discover our foundation": "हमारे फाउंडेशन को जानें",
  "Privacy Policy": "गोपनीयता नीति",
  "Terms & Conditions": "नियम और शर्तें",
  "All rights reserved.": "सर्वाधिकार सुरक्षित।",
};

const maithiliTranslations: Record<string, string> = {
  Home: "मुख्य पृष्ठ",
  "Who We Are": "हम के छी",
  "What We Do": "हम की करैत छी",
  "Our Story": "हमर कथा",
  "Vision & Mission": "दृष्टि आ मिशन",
  "Our Leadership": "हमर नेतृत्व",
  Healthcare: "स्वास्थ्य सेवा",
  Education: "शिक्षा",
  "Child Welfare": "बाल कल्याण",
  "Women's Welfare": "महिला कल्याण",
  "Social Services": "सामाजिक सेवा",
  Programmes: "कार्यक्रम",
  Resources: "संसाधन",
  "Mithila Heritage": "मिथिलाक धरोहर",
  "Blog & News": "ब्लॉग आ समाचार",
  Gallery: "चित्र दीर्घा",
  "Get Involved": "हमरा संग जुड़ू",
  Volunteer: "स्वयंसेवक बनू",
  Partnerships: "साझेदारी",
  Contact: "संपर्क",
  Donate: "दान करू",
  English: "अंग्रेजी",
  Hindi: "हिन्दी",
  Maithili: "मैथिली",
  "Switch language to English": "भाषा अंग्रेजी करू",
  "Switch language to Hindi": "भाषा हिन्दी करू",
  "Switch language to Maithili": "भाषा मैथिली करू",
  "Website language": "वेबसाइटक भाषा",
  "Choose your language": "अपन भाषा चुनू",
  "Main navigation": "मुख्य नेविगेशन",
  Toggle: "बदलू",
  submenu: "उप-मेनू",
  "Open navigation": "नेविगेशन खोलू",
  "Close navigation": "नेविगेशन बन्न करू",
  "Aman Mithila Seva Foundation home": "अमन मिथिला सेवा फाउंडेशनक मुख्य पृष्ठ",
  "Working towards a more inclusive society through initiatives focused on healthcare, education, child welfare, women's welfare and social development.":
    "स्वास्थ्य सेवा, शिक्षा, बाल कल्याण, महिला कल्याण आ सामाजिक विकाससँ जुड़ल पहलसभक माध्यमे समावेशी समाज बनेबाक प्रयास।",
  "Contact Us": "हमरा संपर्क करू",
  "Contact the foundation": "फाउंडेशनसँ संपर्क करू",
  "Contact details": "संपर्क विवरण",
  "Impact & Gallery": "प्रभाव आ चित्र दीर्घा",
  "Explore What We Do": "हमर काज देखू",
  "Explore Education": "शिक्षाक बारेमे जानू",
  "Discover Our Heritage": "अपन धरोहर जानू",
  "A journey of care, dignity and service": "सेवा, सम्मान आ देखभालक यात्रा",
  "EDUCATION & OPPORTUNITY": "शिक्षा आ अवसर",
  "COMMUNITY WELFARE": "सामुदायिक कल्याण",
  "MITHILA HERITAGE": "मिथिलाक धरोहर",
  "Creating hope, empowering lives.": "आशा जगाबी, जीवन सशक्त करी।",
  "Building stronger communities through compassion, meaningful initiatives and opportunities for a better tomorrow.":
    "करुणा, सार्थक पहल आ बेहतर भविष्यक अवसरसँ मजबूत समुदाय बनेबाक प्रयास।",
  "Every child deserves a brighter future.": "हर बच्चा उज्ज्वल भविष्यक अधिकारी अछि।",
  "Supporting educational opportunities, learning resources and the development of young minds.":
    "शिक्षाक अवसर, सीखबाक संसाधन आ बच्चासभक विकासकेँ बढ़ावा देबाक प्रयास।",
  "Stronger communities begin together.": "संगहि आगू बढ़लासँ समुदाय मजबूत होइत अछि।",
  "Working towards inclusive communities through care, participation and meaningful social support.":
    "देखभाल, सहभागिता आ सार्थक सामाजिक सहयोगसँ समावेशी समुदाय बनेबाक प्रयास।",
  "Preserving our roots, inspiring tomorrow.": "अपन जड़ि बचाबी, आगाँक पीढ़ीकेँ प्रेरित करी।",
  "Recognising the importance of preserving and promoting the language, art, culture and heritage of Mithila.":
    "मिथिलाक भाषा, कला, संस्कृति आ धरोहरकेँ बचेनाइ आ बढ़ेनाइ महत्वपूर्ण अछि।",
  "A purpose that": "एहन उद्देश्य जे",
  "begins with people.": "लोकसभसँ शुरू होइत अछि।",
  "A society grows stronger when every individual has the opportunity to learn, develop and live with dignity.":
    "जखन प्रत्येक व्यक्तिकेँ सीखबाक, आगू बढ़बाक आ सम्मानसँ जीबाक अवसर भेटैत अछि, तखन समाज मजबूत होइत अछि।",
  "Three paths, one shared purpose.": "तीन बाट, एक साझा उद्देश्य।",
  "Scroll to see each focus area move around a shared centre.":
    "साझा केंद्रक चारू कात हर कार्यक्षेत्रकेँ देखबाक लेल स्क्रॉल करू।",
  "CARE & WELLBEING": "देखभाल आ कल्याण",
  "LEARNING & OPPORTUNITY": "सीखब आ अवसर",
  "COMMUNITY & SUPPORT": "समुदाय आ सहयोग",
  "Care that supports healthier communities.": "स्वस्थ समुदाय लेल देखभाल।",
  "Proposed work focused on health awareness, wellbeing and access to reliable information.":
    "स्वास्थ्य जागरूकता, कल्याण आ भरोसेमंद जानकारी तक पहुँच पर केंद्रित प्रस्तावित काज।",
  "Learning that opens new possibilities.": "सीखब जे नव संभावना खोलैत अछि।",
  "Encouraging learning, curiosity and educational opportunities for individuals and communities.":
    "व्यक्ति आ समुदाय लेल सीखबाक, जिज्ञासा आ शिक्षाक अवसरकेँ प्रोत्साहित करब।",
  "Community support rooted in dignity.": "सम्मान पर आधारित सामुदायिक सहयोग।",
  "Our commitment begins with people.": "हमर प्रतिबद्धता लोकसभसँ शुरू होइत अछि।",
  "See all programmes": "सभ कार्यक्रम देखू",
  "Healthier communities, stronger futures.": "स्वस्थ समुदाय, मजबूत भविष्य।",
  "Opening doors through learning.": "सीखबाक माध्यमे अवसरक दुआर खोलू।",
  "Building opportunity and confidence.": "अवसर आ आत्मविश्वास बढ़ाउ।",
  "Every child deserves a chance.": "हर बच्चाकेँ अवसर भेटबाक चाही।",
  "Programme areas": "कार्यक्रम क्षेत्र",
  "Core areas of planned work": "प्रस्तावित काजक मुख्य क्षेत्र",
  Objectives: "उद्देश्य",
  "Proposed activities": "प्रस्तावित गतिविधि",
  "OUR FRAMEWORK": "हमर कार्य-रूपरेखा",
  "A clear plan for meaningful impact.": "सार्थक बदलाव लेल स्पष्ट योजना।",
  "Slide": "स्लाइड",
  "of": "मे सँ",
  "Go to slide": "स्लाइड पर जाउ",
  Scroll: "स्क्रॉल करू",
  "Explore this focus area": "ई कार्यक्षेत्र देखू",
  "A stronger future grows when communities move forward together.":
    "समुदाय जखन संगहि आगू बढ़ैत अछि, तखन मजबूत भविष्य बनैत अछि।",
  "We work alongside communities to nurture wellbeing, learning and dignity through thoughtful local initiatives.":
    "स्थानीय पहलसभक माध्यमे कल्याण, शिक्षा आ सम्मान बढ़ेबाक लेल हम समुदायसभक संग काज करैत छी।",
  "Our vision": "हमर दृष्टि",
  "Our mission": "हमर मिशन",
  "Our belief": "हमर विश्वास",
  "Our story": "हमर कथा",
  "Discover our story": "हमर कथा जानू",
  "Join our community": "हमर समुदायसँ जुड़ू",
  "Be the reason a child smiles.": "ककरो बच्चाक मुस्कानक कारण बनू।",
  "Together, we can create opportunities for every child.": "संगहि हम हर बच्चा लेल अवसर बना सकैत छी।",
  "About Our Foundation": "हमर फाउंडेशनक बारेमे",
  "Discover our foundation": "हमर फाउंडेशनकेँ जानू",
  "Learn about our vision, mission and focus areas for social welfare.":
    "समाज कल्याण लेल हमर दृष्टि, मिशन आ कार्यक्षेत्रक बारेमे जानू।",
  "Working towards a more inclusive society.": "अधिक समावेशी समाज बनेबाक प्रयास।",
  "Interested in our work?": "हमर काजमे रुचि अछि?",
  "Contact the foundation to learn more about its objectives and proposed initiatives.":
    "फाउंडेशनक उद्देश्य आ प्रस्तावित पहलसभक बारेमे बेसी जानबाक लेल संपर्क करू।",
  "Explore More": "आओर देखू",
  "Discover Our Purpose and Work": "हमर उद्देश्य आ काज जानू",
  "Blog": "ब्लॉग",
  "News": "समाचार",
  "Featured Article": "विशेष लेख",
  "Read Article": "लेख पढ़ू",
  "Explore Our Articles": "हमर लेखसभ देखू",
  "Latest from the Blog": "ब्लॉगक नवीनतम लेख",
  "Search articles...": "लेख खोजू...",
  "Search articles": "लेख खोजू",
  "Read More": "आओर पढ़ू",
  "No articles found": "कोनो लेख नहि भेटल",
  "Clear Filters": "फिल्टर हटाउ",
  "Stay Connected": "जुड़ल रहू",
  "Back to Blog": "ब्लॉग पर वापस जाउ",
  "Explore Gallery": "चित्र दीर्घा देखू",
  "Explore Our Gallery": "हमर चित्र दीर्घा देखू",
  "Browse photographs by theme and category.": "विषय आ श्रेणी अनुसार तस्वीर देखू।",
  Images: "तस्वीर",
  "Gallery categories": "चित्र दीर्घाक श्रेणी",
  All: "सभ",
  View: "देखू",
  "View Image": "तस्वीर देखू",
  "No images are available in this category.": "एहि श्रेणीमे कोनो तस्वीर उपलब्ध नहि अछि।",
  "Discover the Beauty of Mithila Heritage": "मिथिलाक धरोहरक सुंदरता जानू",
  "Explore the artistic traditions, cultural expressions and heritage of the Mithila region.":
    "मिथिला क्षेत्रक कलात्मक परंपरा, सांस्कृतिक अभिव्यक्ति आ धरोहरकेँ जानू।",
  "Discover Mithila": "मिथिलाकेँ जानू",
  "Close image viewer": "तस्वीर देखबाक विंडो बन्न करू",
  "About the foundation": "फाउंडेशनक बारेमे",
  "Phone number (optional)": "फोन नंबर (वैकल्पिक)",
  "Enter your phone number": "अपन फोन नंबर लिखू",
  "I am interested in": "हम एहि विषयमे रुचि रखैत छी",
  "General enquiry": "सामान्य पूछताछ",
  "Volunteer enquiry": "स्वयंसेवा संबंधी पूछताछ",
  "Partnership enquiry": "साझेदारी संबंधी पूछताछ",
  "Programme information": "कार्यक्रमक जानकारी",
  "What would you like to discuss?": "अहाँ कोन विषय पर बात करय चाहैत छी?",
  "Tell us a little about your enquiry...": "अपन पूछताछक बारेमे किछु कहू...",
  "Send enquiry": "पूछताछ पठाउ",
  "FIND OUR OFFICE": "हमर कार्यालय खोजू",
  "A place to": "एहन ठाम जतय",
  "We welcome meaningful conversations and connections. Find our registered office location below.":
    "हम सार्थक बातचीत आ जुड़ावक स्वागत करैत छी। नीचा हमर पंजीकृत कार्यालयक पता देखू।",
  "REGISTERED OFFICE": "पंजीकृत कार्यालय",
  "GOOD TO KNOW": "जानबाक जरूरी बात",
  "Frequently asked": "अक्सर पूछल जाएवला",
  "questions.": "प्रश्न।",
  "Still have a question?": "अहाँक आओर कोनो प्रश्न अछि?",
  "LET'S MAKE A DIFFERENCE": "आउ, बदलाव आनी",
  "Change begins when": "बदलाव तखन शुरू होइत अछि जखन",
  "we come together.": "हमसभ एकसाथ अबैत छी।",
  "Organisation Name": "संस्थाक नाम",
  "Enter organisation name": "संस्थाक नाम लिखू",
  "Contact Person": "संपर्क व्यक्ति",
  "Enter contact person's name": "संपर्क व्यक्तिक नाम लिखू",
  "Business Email": "व्यावसायिक ईमेल",
  "Enter business email": "व्यावसायिक ईमेल लिखू",
  "Partnership Type": "साझेदारीक प्रकार",
  "Select partnership type": "साझेदारीक प्रकार चुनू",
  Institutional: "संस्थागत",
  Educational: "शैक्षिक",
  Community: "समुदाय",
  "Knowledge sharing": "ज्ञान साझा करब",
  "Corporate collaboration": "कॉर्पोरेट सहयोग",
  "Proposal / Message": "प्रस्ताव / संदेश",
  "Briefly describe your proposed collaboration": "प्रस्तावित सहयोगक संक्षिप्त विवरण दिअ",
  "Send partnership enquiry": "साझेदारी संबंधी पूछताछ पठाउ",
  "Volunteer Enquiry": "स्वयंसेवा संबंधी पूछताछ",
  "Full Name": "पूरा नाम",
  "Enter your name": "अपन नाम लिखू",
  "Email Address": "ईमेल पता",
  "Enter your email": "अपन ईमेल लिखू",
  "Phone Number": "फोन नंबर",
  "Enter your phone": "अपन फोन नंबर लिखू",
  "City / State": "शहर / राज्य",
  "Enter your location": "अपन स्थान लिखू",
  "Area of Interest": "रुचिक क्षेत्र",
  "Select an area": "एकटा क्षेत्र चुनू",
  "Skills and Experience": "कौशल आ अनुभव",
  "Briefly describe your skills and interests": "अपन कौशल आ रुचिक संक्षिप्त विवरण दिअ",
  "Send volunteer enquiry": "स्वयंसेवा संबंधी पूछताछ पठाउ",
  "Sending enquiry…": "पूछताछ पठाएल जा रहल अछि…",
  "Your enquiry will be sent to the foundation team for review. Please do not include sensitive personal information.":
    "अहाँक पूछताछ समीक्षा लेल फाउंडेशनक टीम लग पठाओल जाएत। कृपया संवेदनशील निजी जानकारी नहि लिखू।",
  "Our team will review it and contact you using the details provided.":
    "हमर टीम एकर समीक्षा क' देल गेल विवरणक माध्यमे अहाँसँ संपर्क करत।",
  "Responsible participation": "जिम्मेदारीसँ सहभागिता",
  "Any role details or screening requirements will be discussed with you before an opportunity is confirmed.":
    "अवसर निश्चित होयबाक पहिने भूमिकाक विवरण आ जरूरी जाँचक बारेमे अहाँसँ चर्चा कएल जाएत।",
  "Thank you. Your enquiry has been sent to our team.": "धन्यवाद। अहाँक पूछताछ हमर टीम लग पठा देल गेल अछि।",
  "We couldn't send your enquiry. Please try again later.":
    "अहाँक पूछताछ नहि पठा सकल। कृपया बादमे फेर प्रयास करू।",
  "We couldn't connect. Please try again.": "संपर्क नहि भ' सकल। कृपया फेर प्रयास करू।",
  "Children's welfare": "बच्चासभक कल्याण",
  "Women's welfare": "महिलासभक कल्याण",
  "Child Welfare & Development": "बाल कल्याण आ विकास",
  "Women's Welfare & Empowerment": "महिला कल्याण आ सशक्तिकरण",
  "Community Development & Social Services": "सामुदायिक विकास आ सामाजिक सेवा",
  "Healthcare & Well-being": "स्वास्थ्य सेवा आ कल्याण",
  "Education & Learning": "शिक्षा आ सीखब",
  "Learning & Education": "सीखब आ शिक्षा",
  "Health & Well-being": "स्वास्थ्य आ कल्याण",
  "Community Support": "सामुदायिक सहयोग",
  "Our Areas of Interest": "हमर रुचिक क्षेत्र",
  "Every community has a story worth supporting.": "हर समुदायकेँ सहयोग भेटबाक चाही।",
  "Our proposed work spans different aspects of social well-being. Explore the themes that shape our approach.":
    "हमर प्रस्तावित काज सामाजिक कल्याणक विभिन्न पक्षसभसँ जुड़ल अछि। हमर दृष्टिकोण बनाबयवला विषयसभ देखू।",
  "A shared vision for progress": "प्रगतिक साझा दृष्टि",
  "Areas Where We Aim to": "ओहि क्षेत्रसभमे जतय हम",
  "Make a Difference": "बदलाव आनय चाहैत छी",
  "Explore the objectives and proposed activities of each focus area.":
    "हर कार्यक्षेत्रक उद्देश्य आ प्रस्तावित गतिविधि देखू।",
  "These are proposed focus areas. Programme activities and implementation will depend on planning, resources and applicable requirements.":
    "ई प्रस्तावित कार्यक्षेत्र अछि। कार्यक्रमक गतिविधि आ कार्यान्वयन योजना, संसाधन आ लागू आवश्यकतासभ पर निर्भर करत।",
  "Our Principles": "हमर सिद्धांत",
  "How We Aim to Serve Communities": "हम समुदायसभक सेवा कोना करय चाहैत छी",
  "Purposeful action": "उद्देश्यपूर्ण प्रयास",
  "Guided by care, accountability and respect.": "देखभाल, जवाबदेही आ सम्मानसँ निर्देशित।",
  "Clear Objectives": "स्पष्ट उद्देश्य",
  "Define meaningful objectives and establish clear responsibilities for proposed activities.":
    "सार्थक उद्देश्य तय करू आ प्रस्तावित गतिविधि लेल स्पष्ट जिम्मेदारी निर्धारित करू।",
  "Responsible Implementation": "जिम्मेदारीपूर्वक कार्यान्वयन",
  "Respect applicable laws, regulations and the practical requirements of each initiative.":
    "लागू कानून, नियम आ हर पहल केर व्यावहारिक आवश्यकताक सम्मान करू।",
  "Transparent Communication": "पारदर्शी संवाद",
  "Encourage open communication, appropriate documentation and accountable processes.":
    "खुलल संवाद, उचित दस्तावेजीकरण आ जवाबदेह प्रक्रियाकेँ बढ़ावा दिअ।",
  "Thoughtful Review": "विचारपूर्वक समीक्षा",
  "Review plans, available resources and relevant considerations before making commitments.":
    "प्रतिबद्धता देबाक पहिने योजना, उपलब्ध संसाधन आ जरूरी पहलूसभक समीक्षा करू।",
  "What Guides Us": "हमरा की मार्गदर्शन दैत अछि",
  "The Values Behind Our Vision": "हमर दृष्टिक पाछाँक मूल्य",
  "Interested in Supporting Our": "हमर उद्देश्यकेँ सहयोग देबामे",
  "Purpose?": "रुचि अछि?",
  "We welcome conversations with individuals, institutions and organisations interested in responsible social development.":
    "जिम्मेदार सामाजिक विकासमे रुचि रखयवला व्यक्ति, संस्था आ संगठनसभसँ बातचीतक स्वागत अछि।",
  "Contact the Foundation": "फाउंडेशनसँ संपर्क करू",
  "ABOUT OUR FOUNDATION": "हमर फाउंडेशनक बारेमे",
  "A purpose rooted in": "एहन उद्देश्य जकर जड़ि अछि",
  "service and humanity.": "सेवा आ मानवतामे।",
  "We believe in a society where every individual deserves dignity, opportunity and access to support. Our foundation is committed to working towards that vision through social welfare and community development.":
    "हम एहन समाजमे विश्वास करैत छी जतय प्रत्येक व्यक्तिकेँ सम्मान, अवसर आ सहयोग भेटय। हमर फाउंडेशन समाज कल्याण आ सामुदायिक विकासक माध्यमे एहि दृष्टिक लेल काज करबाक लेल प्रतिबद्ध अछि।",
  "ROOTED IN PURPOSE. DRIVEN BY SERVICE.": "उद्देश्यसँ जुड़ल। सेवासँ प्रेरित।",
  "Service with purpose": "उद्देश्यपूर्ण सेवा",
  "A vision rooted in people, participation and shared progress.":
    "लोक, सहभागिता आ साझा प्रगतिमे निहित दृष्टि।",
  "Our guiding approach": "हमर मार्गदर्शक दृष्टिकोण",
  "Our Approach": "हमर दृष्टिकोण",
  "Social development begins with": "सामाजिक विकासक शुरुआत होइत अछि",
  "understanding people.": "लोकसभकेँ बुझलासँ।",
  "Aman Mithila Seva Foundation aims to work towards social development by exploring initiatives that address important community needs.":
    "अमन मिथिला सेवा फाउंडेशन समुदायकेँ जरूरी आवश्यकतासभ पूरा करयवला पहलसभक संभावना खोजि सामाजिक विकास लेल काज करय चाहैत अछि।",
  "Our proposed focus areas reflect a commitment to education, health awareness, child welfare, women's well-being and community support. Activities will be developed responsibly, based on available resources, partnerships and applicable requirements.":
    "हमर प्रस्तावित कार्यक्षेत्र शिक्षा, स्वास्थ्य जागरूकता, बाल कल्याण, महिला कल्याण आ सामुदायिक सहयोगक प्रति प्रतिबद्धता देखबैत अछि। गतिविधिसभ उपलब्ध संसाधन, साझेदारी आ लागू आवश्यकताक आधार पर जिम्मेदारीसँ विकसित कएल जाएत।",
  "Purpose with responsibility": "जिम्मेदारीसँ उद्देश्य",
  "Programme areas are planned and under development.":
    "कार्यक्रम क्षेत्रसभक योजना आ विकास भ' रहल अछि।",
  "Explore Focus Areas": "कार्य क्षेत्र देखू",
  "Get in Touch": "संपर्क करू",
  "People First": "लोक पहिने",
  "Illustrative imagery": "सांकेतिक चित्र",
  "Every child deserves the chance to thrive.": "हर बच्चाकेँ आगू बढ़बाक अवसर भेटबाक चाही।",
  "Safety, dignity and care at the heart of every decision.":
    "हर निर्णयक केंद्रमे सुरक्षा, सम्मान आ देखभाल।",
  "Children thrive when safety, care and opportunity grow together.":
    "सुरक्षा, देखभाल आ अवसर संगहि बढ़ैत अछि तखन बच्चासभ नीक जकाँ विकसित होइत अछि।",
  "Safe, supportive environments help children learn, develop and feel valued.":
    "सुरक्षित आ सहयोगी वातावरण बच्चासभकेँ सीखय, विकसित होय आ अपन मूल्य बुझयमे मदद करैत अछि।",
  "Opportunity grows when women are supported.": "महिलासभकेँ सहयोग भेटलासँ अवसर बढ़ैत अछि।",
  "Skills and support can help unlock new opportunities.":
    "कौशल आ सहयोग नव अवसरक दुआर खोलि सकैत अछि।",
  "When women thrive, communities grow.": "महिलासभ आगू बढ़ैत छथि त' समुदाय सेहो विकसित होइत अछि।",
  "Strong communities grow together.": "मजबूत समुदाय संगहि आगू बढ़ैत अछि।",
  "Listen first. Build partnerships. Strengthen communities.":
    "पहिने सुनू। साझेदारी बनाउ। समुदायकेँ मजबूत करू।",
  "Strong communities grow when people are heard and included.":
    "लोकसभक बात सुनल जाइत अछि आ हुनका शामिल कएल जाइत अछि तखन समुदाय मजबूत होइत अछि।",
  "Change grows from community.": "बदलाव समुदायसँ शुरू होइत अछि।",
  "Listening, connecting and working together.": "सुनब, जुड़ब आ संगहि काज करब।",
  "Would You Like to Know More?": "अहाँ आओर जानय चाहैत छी?",
  "Community First": "समुदाय पहिने",
  "Awareness & Opportunity": "जागरूकता आ अवसर",
  "Inclusive Development": "समावेशी विकास",
  "Shared Purpose": "साझा उद्देश्य",
  "Working Together": "संगहि काज करब",
  "Collective Action": "सामूहिक प्रयास",
  "Building stronger communities together": "संगहि मजबूत समुदाय बनायब",
  "Creating possibilities through collaboration": "सहयोगसँ संभावना बनायब",
  "Every contribution can create an opportunity": "हर योगदान अवसर बना सकैत अछि",
  "Explore Our Heritage": "हमर धरोहर देखू",
  "Cultural Expressions": "सांस्कृतिक अभिव्यक्ति",
  "Celebrating the Traditions of Mithila": "मिथिलाक परंपराक उत्सव",
  "Madhubani Painting": "मधुबनी चित्रकला",
  "Nature-Inspired Motifs": "प्रकृतिसँ प्रेरित आकृति",
  "Stories and Traditions": "कथा आ परंपरा",
  "Cultural Identity": "सांस्कृतिक पहचान",
  "Creative Expression": "रचनात्मक अभिव्यक्ति",
  "Heritage Awareness": "धरोहरक प्रति जागरूकता",
  "Keep Reading": "पढ़ैत रहू",
  "Related Articles": "संबंधित लेख",
  "Explore More Articles": "आओर लेख देखू",
  "Article categories": "लेखक श्रेणी",
  "Healthcare awareness": "स्वास्थ्य जागरूकता",
  "Child welfare": "बाल कल्याण",
  "Community support": "सामुदायिक सहयोग",
  "Digital and communication": "डिजिटल आ संचार",
  "Other": "अन्य",
  "Registered Office": "पंजीकृत कार्यालय",
  "Partnership Enquiry": "साझेदारी संबंधी पूछताछ",
  "Let's explore a": "आउ, खोजी",
  "shared opportunity.": "साझा अवसर।",
  "Organisations and institutions interested in exploring potential collaboration can review this planned enquiry form as a preview of the information intended to be collected.":
    "संभावित सहयोगक संभावना देखय चाहयवला संगठन आ संस्थासभ एहि योजनाबद्ध पूछताछ फॉर्ममे माँगल जाएवला जानकारीक नमूना देख सकैत अछि।",
  "Together, we grow.": "संगहि हमसभ बढ़ैत छी।",
  "COMMUNITY FIRST": "समुदाय पहिने",
  "Inspired by our roots.": "अपन जड़िसँ प्रेरित।",
  "Committed to society.": "समाज लेल प्रतिबद्ध।",
  "Aman Mithila Seva Foundation is a Section 8 non-profit organization based in New Delhi, India. Its identity reflects a commitment to social welfare and the development of communities.":
    "अमन मिथिला सेवा फाउंडेशन नई दिल्ली, भारतमे स्थित सेक्शन 8 गैर-लाभकारी संस्था अछि। एकर पहचान समाज कल्याण आ समुदायसभक विकासक प्रति प्रतिबद्धता देखबैत अछि।",
  "The foundation draws cultural inspiration from Mithila, a region known for its artistic heritage, traditions and strong sense of community.":
    "फाउंडेशन मिथिलासँ सांस्कृतिक प्रेरणा लैत अछि, जे कलात्मक धरोहर, परंपरा आ सामुदायिक एकताक लेल प्रसिद्ध क्षेत्र अछि।",
  "With a wider vision of serving communities across India, the foundation focuses on healthcare, education, child welfare, women's welfare and other social services.":
    "भारत भरिक समुदायसभक सेवा करबाक व्यापक दृष्टिसँ फाउंडेशन स्वास्थ्य सेवा, शिक्षा, बाल कल्याण, महिला कल्याण आ अन्य सामाजिक सेवापर ध्यान दैत अछि।",
  "Meaningful progress begins with care, responsibility and collective effort.":
    "सार्थक प्रगतिक शुरुआत देखभाल, जिम्मेदारी आ सामूहिक प्रयाससँ होइत अछि।",
  "The foundation.": "फाउंडेशन।",
  "By the details.": "विवरणक आधार पर।",
  "Established with a purpose.": "एकटा उद्देश्यक संग स्थापित।",
  "Under its Memorandum of Association, the foundation's income and property must be applied solely towards its stated objects and may not be distributed to members as profit.":
    "अपन संस्था-पत्रक अनुसार, फाउंडेशनक आय आ संपत्तिक उपयोग केवल घोषित उद्देश्य लेल कएल जाएत आ सदस्यसभमे लाभक रूपमे बाँटल नहि जाएत।",
  "A vision for tomorrow.": "आगाँक लेल एकटा दृष्टि।",
  "A mission for today.": "आइ लेल एकटा मिशन।",
  "OUR VISION": "हमर दृष्टि",
  "A society where opportunity and dignity are accessible to all.":
    "एहन समाज जतय सभकेँ अवसर आ सम्मान भेटय।",
  "To work towards an inclusive and supportive society that values well-being, education, equal opportunity and social progress.":
    "कल्याण, शिक्षा, समान अवसर आ सामाजिक प्रगतिकेँ महत्व देनिहार समावेशी आ सहयोगी समाज लेल काज करब।",
  "OUR MISSION": "हमर मिशन",
  "Working towards positive social development through service.":
    "सेवाक माध्यमे सकारात्मक सामाजिक विकास लेल काज करब।",
  "To pursue social welfare initiatives in healthcare, education, child welfare, women's welfare and other areas of community support.":
    "स्वास्थ्य सेवा, शिक्षा, बाल कल्याण, महिला कल्याण आ सामुदायिक सहयोगक अन्य क्षेत्रसभमे समाज कल्याणक पहल करब।",
  "Turning our purpose into meaningful action.": "अपन उद्देश्यकेँ सार्थक काजमे बदलैत।",
  "The foundation's objectives cover several interconnected areas of social welfare and community development.":
    "फाउंडेशनक उद्देश्य समाज कल्याण आ सामुदायिक विकासक कतेको परस्पर जुड़ल क्षेत्रसभकेँ समेटैत अछि।",
  "Where our purpose": "जतय हमर उद्देश्य",
  "meets community needs.": "समुदायक आवश्यकतासँ मिलैत अछि।",
  Explore: "देखू",
  "Explore this area": "ई क्षेत्र देखू",
  "Guided by responsibility.": "जिम्मेदारीसँ निर्देशित।",
  "United by purpose.": "उद्देश्यसँ एकजुट।",
  "Director of Aman Mithila Seva Foundation": "अमन मिथिला सेवा फाउंडेशनक निदेशक",
  "What guides us.": "हमरा की मार्गदर्शन दैत अछि।",
  "What defines us.": "हमर पहचान की अछि।",
  "A vision that reaches": "एहन दृष्टि जे पहुँचैत अछि",
  "across India.": "पूरा भारतमे।",
  "The foundation's stated area of operation is the whole of India. Its work is intended to contribute to social welfare and community development across the country.":
    "फाउंडेशनक घोषित कार्यक्षेत्र पूरा भारत अछि। एकर काज देशभरिमे समाज कल्याण आ सामुदायिक विकासमे योगदान देबाक उद्देश्य रखैत अछि।",
  "AREA OF OPERATION": "कार्य क्षेत्र",
  "Whole of India": "पूरा भारत",
  INDIA: "भारत",
  "Be part of a journey": "एकटा यात्राक हिस्सा बनू",
  "built on service.": "जे सेवापर आधारित अछि।",
  "Connect with Aman Mithila Seva Foundation to learn more about its purpose and explore opportunities for collaboration.":
    "अमन मिथिला सेवा फाउंडेशनक उद्देश्य जानबाक आ सहयोगक अवसर खोजबाक लेल संपर्क करू।",
  "Discover What We Do": "हमर काज जानू",
  "About this article": "एहि लेखक बारेमे",
  "This article shares general information and the foundation's stated areas of interest. Proposed activities should not be interpreted as completed projects or verified impact.":
    "ई लेख सामान्य जानकारी आ फाउंडेशनक घोषित रुचिक क्षेत्रसभ बतबैत अछि। प्रस्तावित गतिविधिकेँ पूरा भेल परियोजना वा सत्यापित प्रभाव नहि मानू।",
  "Stories, Ideas & Perspectives": "कथा, विचार आ दृष्टिकोण",
  "Explore perspectives on social welfare, education, healthcare, women's welfare and the cultural heritage of Mithila.":
    "समाज कल्याण, शिक्षा, स्वास्थ्य सेवा, महिला कल्याण आ मिथिलाक सांस्कृतिक धरोहरसँ जुड़ल विचार जानू।",
  "Knowledge & awareness": "ज्ञान आ जागरूकता",
  "Foundation perspectives": "फाउंडेशनक दृष्टिकोण",
  "Community members gathered outdoors for a discussion": "बाहर चर्चा लेल जुटल समुदाय सदस्य",
  "Community perspectives": "सामुदायिक दृष्टिकोण",
  "Ideas for a stronger tomorrow": "मजबूत भविष्य लेल विचार",
  Read: "पढ़ू",
  "Try another search term or select a different category.":
    "दोसर शब्द खोजू वा अलग श्रेणी चुनू।",
  "Stories that inspire positive change.": "सकारात्मक बदलाव लेल प्रेरित करयवला कथा।",
  "Visit our website for future articles and verified foundation updates.":
    "आगाँक लेख आ फाउंडेशनक सत्यापित जानकारी लेल हमर वेबसाइट देखू।",
  "Every meaningful journey begins with a": "हर सार्थक यात्रा शुरू होइत अछि",
  "conversation.": "एकटा बातचीतसँ।",
  "Whether you want to learn about our work, explore ways to contribute, or simply say hello, we're always happy to connect.":
    "अहाँ हमर काज जानय चाहैत छी, योगदानक तरीका खोजय चाहैत छी वा बस नमस्कार कहय चाहैत छी—हम अहाँसँ जुड़ि प्रसन्न होयब।",
  "Start a conversation": "बातचीत शुरू करू",
  "Explore contact details": "संपर्क विवरण देखू",
  "Children smiling together": "संगहि मुस्कुराइत बच्चासभ",
  "A little conversation can create a big change.": "छोट बातचीत पैघ बदलाव आनि सकैत अछि।",
  "There are many ways to": "जुड़बाक बहुत रास तरीका अछि",
  "connect.": "संपर्क करबाक।",
  "Every connection starts somewhere. Choose the way that works best for you and let's take the first step together.":
    "हर जुड़ाव कतहु ने कतहु शुरू होइत अछि। अपन लेल नीक तरीका चुनू आ पहिल कदम संगहि उठाबी।",
  "How can we": "हम अहाँक",
  "help you?": "कोना मदद क' सकैत छी?",
  "We'd love to understand what brings you here. Whether it's a question, a volunteering idea, or a possible collaboration, this is a good place to begin.":
    "अहाँ एतय किए आएल छी, ई बुझबाक हम चाहब। प्रश्न, स्वयंसेवाक विचार वा संभावित सहयोग—शुरुआत लेल ई नीक जगह अछि।",
  "Your trust matters": "अहाँक भरोसा महत्वपूर्ण अछि",
  "Your enquiry will be emailed to the foundation. Please avoid including sensitive personal information.":
    "अहाँक पूछताछ ईमेल द्वारा फाउंडेशन लग पठाओल जाएत। कृपया संवेदनशील निजी जानकारी नहि लिखू।",
  TO: "प्रति",
  "Aman Mithila Seva Foundation": "अमन मिथिला सेवा फाउंडेशन",
  "Contact form": "संपर्क फॉर्म",
  "Your name": "अहाँक नाम",
  "Email address": "ईमेल पता",
  "you@example.com": "you@example.com",
  Subject: "विषय",
  "Your message": "अहाँक संदेश",
  "Your details will be used to respond to your enquiry. Please don't include sensitive personal information.":
    "अहाँक विवरणक उपयोग पूछताछक जवाब देबाक लेल कएल जाएत। कृपया संवेदनशील निजी जानकारी नहि लिखू।",
  "Get directions": "रास्ता देखू",
  "Aman Mithila Seva Foundation registered office location":
    "अमन मिथिला सेवा फाउंडेशनक पंजीकृत कार्यालयक पता",
  "Get in touch": "संपर्क करू",
  "The foundation's registered office is located at": "फाउंडेशनक पंजीकृत कार्यालय एतय स्थित अछि",
  "Every conversation, every idea, and every helping hand can become part of something meaningful. We'd be glad to hear from you.":
    "हर बातचीत, हर विचार आ मददक हर हाथ सार्थक प्रयासक हिस्सा बनि सकैत अछि। अहाँक बात सुनि हमरा खुशी होयत।",
  "Get involved": "जुड़ू",
  "Our Gallery": "हमर चित्र दीर्घा",
  "Stories, Culture": "कथा, संस्कृति",
  "& Community": "आ समुदाय",
  "A visual space celebrating community, learning, well-being and the cultural roots that inspire our foundation.":
    "समुदाय, शिक्षा, कल्याण आ फाउंडेशनकेँ प्रेरित करयवला सांस्कृतिक जड़िक उत्सव मनबैत चित्र दीर्घा।",
  Culture: "संस्कृति",
  Connection: "जुड़ाव",
  "Mithila folk art depicting a community beneath a tree": "गाछ तर समुदाय देखबैत मिथिलाक लोककला",
  "Art, culture and community": "कला, संस्कृति आ समुदाय",
  "About these photographs": "एहि तस्वीरसभक बारेमे",
  "Images are illustrative and may not depict a specific completed foundation programme.":
    "ई चित्र उदाहरण लेल अछि; संभव अछि जे ई फाउंडेशनक कोनो खास पूरा भेल कार्यक्रम नहि देखबैत हो।",
  "Visual Collection": "चित्र संग्रह",
  "Our Cultural Roots": "हमर सांस्कृतिक जड़ि",
  "Previous image": "पिछला तस्वीर",
  "Next image": "अगिला तस्वीर",
  "What we do": "हमर काज",
  "Small steps.": "छोट कदम।",
  "Meaningful change.": "सार्थक बदलाव।",
  "Our work focuses on areas that can help individuals, children and communities move towards a better future.":
    "हमर काज ओहि क्षेत्रसभपर केंद्रित अछि जे व्यक्ति, बच्चा आ समुदायकेँ बेहतर भविष्य दिस बढ़यमे मदद करैत अछि।",
  "Learn about": "एहि बारेमे जानू",
  "Know More": "आओर जानू",
  "Be part of the change": "बदलावक हिस्सा बनू",
  "Every contribution": "हर योगदान",
  "deserves transparency.": "पारदर्शिता योग्य अछि।",
  "Meaningful change begins with compassion, commitment and collective effort. Explore the areas where Aman Mithila Seva Foundation aims to make a difference.":
    "सार्थक बदलावक शुरुआत करुणा, प्रतिबद्धता आ सामूहिक प्रयाससँ होइत अछि। ओहि क्षेत्रसभकेँ देखू जतय अमन मिथिला सेवा फाउंडेशन बदलाव आनय चाहैत अछि।",
  "Explore contribution details": "योगदानक विवरण देखू",
  "Together for good": "भलाई लेल संगहि",
  "Building stronger communities": "मजबूत समुदाय बनायब",
  "Support with purpose": "उद्देश्यपूर्ण सहयोग",
  "Help good work": "नीक काजकेँ मदद करू",
  "take root.": "जड़ि पकड़य दिअ।",
  "We believe every meaningful effort starts with a shared intention to make life better for others. Learn about our focus areas and stay connected with our work.":
    "हम मानैत छी जे हर सार्थक प्रयास दोसरक जीवन बेहतर बनयबाक साझा इच्छासँ शुरू होइत अछि। हमर कार्यक्षेत्र जानू आ काजसँ जुड़ल रहू।",
  "Transparent communication and responsible engagement matter to us.":
    "पारदर्शी संवाद आ जिम्मेदार सहभागिता हमरा लेल महत्वपूर्ण अछि।",
  "Contribution preview": "योगदानक पूर्वावलोकन",
  "Choose an amount": "राशि चुनू",
  "Enter a custom amount": "अपन मनपसंद राशि लिखू",
  "Custom amount (INR)": "मनपसंद राशि (INR)",
  "Enter amount": "राशि लिखू",
  "Contribution frequency preview": "योगदानक आवृत्तिक पूर्वावलोकन",
  "Your selection preview": "अहाँक चयनक पूर्वावलोकन",
  "Selected amount": "चुनल गेल राशि",
  Frequency: "आवृत्ति",
  "This is an illustrative selection only. Online donations are not currently enabled. Please do not transfer funds to unofficial accounts or payment links.":
    "ई केवल उदाहरण लेल चयन अछि। ऑनलाइन दान एखन उपलब्ध नहि अछि। कृपया अनधिकृत खाता वा भुगतान लिंक पर राशि नहि पठाउ।",
  "Donation facility coming soon": "दान सुविधा जल्दे शुरू होयत",
  "More than financial support": "केवल आर्थिक सहयोग नहि",
  "Support can take": "सहयोगक रूप भ' सकैत अछि",
  "more than one form.": "अनेक प्रकार।",
  "Online donations are not enabled yet. In the meantime, learn about the foundation, explore volunteering, or connect with the team about a partnership.":
    "ऑनलाइन दान एखन शुरू नहि भेल अछि। एहि बीच फाउंडेशनक बारेमे जानू, स्वयंसेवा देखू वा साझेदारी लेल टीमसँ संपर्क करू।",
  "Trust & transparency": "भरोसा आ पारदर्शिता",
  "Trust is built": "भरोसा बनैत अछि",
  "through clarity.": "स्पष्टतासँ।",
  "We believe responsible community engagement begins with openness. We aim to communicate clearly about our work, objectives and official channels.":
    "हम मानैत छी जे जिम्मेदार सामुदायिक सहभागिताक शुरुआत खुलापनसँ होइत अछि। हम अपन काज, उद्देश्य आ आधिकारिक माध्यमक बारेमे स्पष्ट जानकारी देबाक प्रयास करैत छी।",
  "Change begins with": "बदलावक शुरुआत होइत अछि",
  "coming together.": "एकसाथ अयलासँ।",
  "Discover our foundation, understand our objectives and connect with us to learn more about our work.":
    "हमर फाउंडेशनकेँ जानू, उद्देश्य बुझू आ हमर काजक बारेमे आओर जानबाक लेल संपर्क करू।",
  "Be Part of Positive Change": "सकारात्मक बदलावक हिस्सा बनू",
  "Together, We Can Build a More Inclusive Tomorrow": "संगहि हमसभ बेसी समावेशी भविष्य बना सकैत छी",
  "Meaningful social change begins with people who care. Discover how you may be able to contribute to the objectives of Aman Mithila Seva Foundation.":
    "सार्थक सामाजिक बदलावक शुरुआत चिंतित लोकसभसँ होइत अछि। जानू जे अहाँ अमन मिथिला सेवा फाउंडेशनक उद्देश्यसभमे कोना योगदान द' सकैत छी।",
  "Become a Volunteer": "स्वयंसेवक बनू",
  "Explore Partnerships": "साझेदारी देखू",
  "People working together in a community setting": "समुदायमे संगहि काज करैत लोक",
  "Participation. Partnership. Purpose.": "सहभागिता। साझेदारी। उद्देश्य।",
  "Ways to Participate": "सहभागिताक तरीका",
  "Find Your Way to Make a Difference": "बदलाव आनबाक अपन तरीका खोजू",
  "Whether you contribute your time, professional expertise or organisational support, every responsible contribution can help strengthen a shared mission.":
    "अहाँ समय, पेशेवर विशेषज्ञता वा संस्थागत सहयोग दिअ—हर जिम्मेदार योगदान साझा मिशनकेँ मजबूत क' सकैत अछि।",
  "Children learning together": "संगहि सीखैत बच्चासभ",
  "Our Areas of Focus": "हमर कार्यक्षेत्र",
  "Be Connected to Work That Matters": "महत्वपूर्ण काजसँ जुड़ू",
  "The foundation's objectives include working towards social welfare across India, with cultural roots in the Mithila region.":
    "फाउंडेशनक उद्देश्य भारत भरिमे समाज कल्याण लेल काज करब अछि, जकर सांस्कृतिक जड़ि मिथिला क्षेत्रमे अछि।",
  "Education and learning opportunities": "शिक्षा आ सीखबाक अवसर",
  "Healthcare and wellbeing": "स्वास्थ्य सेवा आ कल्याण",
  "Other social services": "अन्य सामाजिक सेवा",
  "These are focus areas and proposed objectives, not a representation of completed programmes.":
    "ई कार्यक्षेत्र आ प्रस्तावित उद्देश्य अछि, पूरा भेल कार्यक्रमक विवरण नहि।",
  "How We Aim to Work": "हम कोना काज करबाक सोचैत छी",
  "Participation With Purpose": "उद्देश्यपूर्ण सहभागिता",
  "Start a Conversation": "बातचीत शुरू करू",
  "Have an Idea or Want to Collaborate?": "कोनो विचार अछि वा सहयोग करय चाहैत छी?",
  "Explore the available participation routes and learn more about the foundation.":
    "उपलब्ध सहभागिताक तरीका देखू आ फाउंडेशनक बारेमे बेसी जानू।",
  "Visit Contact Page": "संपर्क पृष्ठ देखू",
  "Tell us about": "हमरा बताउ",
  "your interest.": "अहाँक रुचिक बारेमे।",
  "Share a little about your interests and experience. Our team will review your enquiry and follow up with you.":
    "अपन रुचि आ अनुभवक बारेमे किछु बताउ। हमर टीम अहाँक पूछताछ देखत आ फेर संपर्क करत।",
  "People working together in a volunteering activity": "स्वयंसेवाक गतिविधिमे संगहि काज करैत लोक",
  "The Living Heritage": "जीवंत धरोहर",
  "of Mithila": "मिथिलाक",
  "Rooted in the cultural identity of Mithila, we recognise the importance of preserving traditions, celebrating creativity and passing cultural knowledge to future generations.":
    "मिथिलाक सांस्कृतिक पहिचानसँ जुड़ल हम परंपरा बचेनाइ, रचनात्मकताक उत्सव मनौनाइ आ सांस्कृतिक ज्ञान अगिला पीढ़ी तक पहुँचेनाइ महत्वपूर्ण मानैत छी।",
  "Decorative artwork representing artistic expression": "कलात्मक अभिव्यक्ति देखबैत सजावटी कला",
  Tradition: "परंपरा",
  Creativity: "रचनात्मकता",
  Identity: "पहिचान",
  Mithila: "मिथिला",
  "A Heritage of Art, Stories and Shared Traditions": "कला, कथाक आ साझा परंपराक धरोहर",
  "Mithila is a culturally distinctive region associated with northern Bihar and adjoining parts of Nepal. Its identity is reflected in its languages, literature, festivals, customs, traditional knowledge and artistic practices.":
    "मिथिला उत्तरी बिहार आ नेपालक सटल क्षेत्रसभसँ जुड़ल विशिष्ट सांस्कृतिक क्षेत्र अछि। एकर पहिचान भाषा, साहित्य, पर्व-त्योहार, रीति-रिवाज, पारंपरिक ज्ञान आ कलात्मक अभ्याससभमे देखाइत अछि।",
  "The region is especially recognised for Madhubani painting, a traditional art form with distinctive patterns, detailed compositions and themes drawn from nature, daily life and cultural narratives.":
    "ई क्षेत्र खास क' मधुबनी चित्रकलाक लेल प्रसिद्ध अछि, जे विशिष्ट आकृति, बारीक रचना आ प्रकृति, दैनिक जीवन तथा सांस्कृतिक कथासँ प्रेरित विषयवला पारंपरिक कला अछि।",
  "Aman Mithila Seva Foundation acknowledges these cultural roots as an important part of its identity and seeks to encourage awareness and appreciation of Mithila's heritage.":
    "अमन मिथिला सेवा फाउंडेशन एहि सांस्कृतिक जड़िसभकेँ अपन पहिचानक महत्वपूर्ण हिस्सा मानैत अछि आ मिथिलाक धरोहरक प्रति जागरूकता आ सम्मान बढ़ेबाक प्रयास करैत अछि।",
  "An introduction to selected artistic and cultural expressions associated with the region.":
    "एहि क्षेत्रसँ जुड़ल चुनल कलात्मक आ सांस्कृतिक अभिव्यक्तिसभक परिचय।",
  "The photographs on this page are illustrative stock imagery, not verified photographs of traditional Mithila artwork.":
    "एहि पृष्ठक तस्वीर उदाहरण लेल अछि; ई पारंपरिक मिथिला कलाक सत्यापित तस्वीर नहि अछि।",
  "Keeping Cultural Identity Meaningful": "सांस्कृतिक पहिचानकेँ अर्थपूर्ण बनौने रहब",
  "Our roots connect us to our past, while our values guide the future we hope to build.":
    "हमर जड़ि हमरा अतीतसँ जोड़ैत अछि, आ हमर मूल्य ओहि भविष्यक बाट देखबैत अछि जे हम बनयबाक आशा करैत छी।",
  "Learn more about the foundation, its objectives and its proposed areas of social development.":
    "फाउंडेशन, एकर उद्देश्य आ सामाजिक विकासक प्रस्तावित क्षेत्रसभक बारेमे बेसी जानू।",
  "Stories from our community": "हमर समुदायक कथा",
  "Show previous story": "पिछली कथा देखाउ",
  "Show next story": "अगिला कथा देखाउ",
  "Previous story": "पिछली कथा",
  "Next story": "अगिला कथा",
  "Go to story": "कथा पर जाउ",
  "Join 1000 people building a better tomorrow.": "बेहतर भविष्य बनबैत 1000 लोकसभसँ जुड़ू।",
  "One Child.": "एक बच्चा।",
  "One Teacher.": "एक शिक्षक।",
  "One Book.": "एक किताब।",
  "Can change the world.": "दुनिया बदलि सकैत अछि।",
  "Students showing improved academic performance.": "बेहतर शैक्षणिक प्रदर्शन करैत विद्यार्थी।",
  "Foundation stories and hero": "फाउंडेशनक कथा आ मुख्य परिचय",
  "Story slide navigation": "कथा स्लाइड नेविगेशन",
  "ROOTED IN COMMUNITY": "समुदायमे जड़ि",
  "Care today.": "आइ देखभाल।",
  "Brighter futures tomorrow.": "काल्हि उज्ज्वल भविष्य।",
  "From learning and wellbeing to community support, progress begins by listening, standing together and making room for possibility.":
    "शिक्षा आ कल्याणसँ ल' क' सामुदायिक सहयोग धरि, प्रगतिक शुरुआत सुनब, संगहि ठाढ़ होयब आ संभावना लेल जगह बनेबासँ होइत अछि।",
  "A shared effort can make room for a brighter tomorrow.":
    "साझा प्रयास उज्ज्वल भविष्यक बाट खोलि सकैत अछि।",
  "These figures describe the foundation's programme framework and proposed work, not completed beneficiary outcomes.":
    "ई आँकड़ा फाउंडेशनक कार्यक्रम रूपरेखा आ प्रस्तावित काज बतबैत अछि, पूरा भेल लाभार्थी परिणाम नहि।",
  "Explore this heritage": "ई धरोहर देखू",
  "Preserving Mithila's Heritage, Celebrating Its Identity.":
    "मिथिलाक धरोहर बचाबी, एकर पहिचानक उत्सव मनाबी।",
  "Discover the traditions, artistic expressions and cultural roots that make Mithila a living heritage worth celebrating and preserving.":
    "ओहि परंपरा, कलात्मक अभिव्यक्ति आ सांस्कृतिक जड़िसभकेँ जानू जे मिथिलाकेँ उत्सव आ संरक्षण योग्य जीवंत धरोहर बनबैत अछि।",
  "Explore Mithila Heritage": "मिथिलाक धरोहर देखू",
  "The Timeless Heritage of Mithila.": "मिथिलाक शाश्वत धरोहर।",
  "Madhubani art, festivals, folk music and traditional crafts of Mithila":
    "मिथिलाक मधुबनी कला, पर्व-त्योहार, लोकसंगीत आ पारंपरिक शिल्प",
  "Mithila heritage highlights": "मिथिलाक धरोहरक खास बात",
  "A celebration of Mithila's art, traditions, music and cultural identity.":
    "मिथिलाक कला, परंपरा, संगीत आ सांस्कृतिक पहिचानक उत्सव।",
  "A future where every life matters.": "एहन भविष्य जतय हर जीवन महत्वपूर्ण अछि।",
  "We envision a society where compassion, opportunity and collective responsibility help every individual move towards a life of dignity.":
    "हम एहन समाजक कल्पना करैत छी जतय करुणा, अवसर आ सामूहिक जिम्मेदारी हर व्यक्तिकेँ सम्मानपूर्ण जीवन दिस बढ़यमे मदद करैत अछि।",
  "Meaningful change begins when we work together.":
    "सार्थक बदलाव संगहि काज करबासँ शुरू होइत अछि।",
  "Rooted in compassion. Guided by purpose. Open to all.":
    "करुणामे जड़ि। उद्देश्यसँ निर्देशित। सभ लेल खुलल।",
  "A few helpful answers to questions you may have about the foundation and how you can connect with us.":
    "फाउंडेशन आ हमरा संग जुड़बाक तरीकासभक बारेमे अहाँक संभावित प्रश्नक किछु उपयोगी उत्तर।",
  "Contact our team": "हमर टीमसँ संपर्क करू",
  "Artistic creative work": "कलात्मक रचनात्मक काज",
  "See How Lives Are Changing": "देखू, जीवन कोना बदलि रहल अछि",
  "We believe stronger communities grow when people have access to opportunity, care and support. Our work is centred around five areas of social welfare.":
    "हम मानैत छी जे अवसर, देखभाल आ सहयोग भेटलासँ समुदाय मजबूत होइत अछि। हमर काज समाज कल्याणक पाँच क्षेत्रसभपर केंद्रित अछि।",
  "Illustrative stock photograph of people connecting at a community gathering":
    "सामुदायिक मिलनमे लोकसभक जुड़ाव देखबैत सांकेतिक तस्वीर",
  Foundation: "फाउंडेशन",
  "Women Welfare": "महिला कल्याण",
  "Why community participation, compassion and long-term commitment matter when working towards a more inclusive society.":
    "समावेशी समाज लेल काज करैत समय सामुदायिक सहभागिता, करुणा आ दीर्घकालीन प्रतिबद्धता किएक महत्वपूर्ण अछि।",
  "Strong communities are built when people participate, support one another and work together towards shared goals. Social service is not only about providing assistance. It is also about understanding local needs and creating opportunities for people to contribute.":
    "जखन लोकसभ भाग लैत छथि, एक-दोसरक सहयोग करैत छथि आ साझा लक्ष्य लेल संगहि काज करैत छथि, तखन मजबूत समुदाय बनैत अछि। सामाजिक सेवा केवल सहायता देब नहि, बल्कि स्थानीय आवश्यकता बुझब आ लोकसभ लेल योगदानक अवसर बनायब सेहो अछि।",
  "Community participation helps ensure that initiatives are relevant to the people they are intended to support. Listening to local voices can help identify challenges, priorities and practical solutions.":
    "सामुदायिक सहभागिता सुनिश्चित करैत अछि जे पहल ओहि लोकसभ लेल उपयोगी हो, जिनका सहयोग देबाक उद्देश्य अछि। स्थानीय लोकक बात सुनलासँ चुनौती, प्राथमिकता आ व्यावहारिक समाधान चिन्हबाक मदद भेटैत अछि।",
  "A people-centred approach": "लोक-केंद्रित दृष्टिकोण",
  "A people-centred approach begins with dignity, inclusion and respect. Every individual should have the opportunity to access essential services and participate in community life.":
    "लोक-केंद्रित दृष्टिकोण सम्मान, समावेशन आ आदरसँ शुरू होइत अछि। प्रत्येक व्यक्तिकेँ जरूरी सेवासभ तक पहुँच आ सामुदायिक जीवनमे भाग लेबाक अवसर भेटबाक चाही।",
  "Organisations working in social welfare can support this approach by developing responsible programmes, building partnerships and maintaining transparency in their work.":
    "समाज कल्याणमे काज करयवला संगठन जिम्मेदार कार्यक्रम बनाक', साझेदारी क' आ अपन काजमे पारदर्शिता रखि एहि दृष्टिकोणकेँ सहयोग द' सकैत अछि।",
  "Working towards inclusive development": "समावेशी विकासक दिशा मे काज",
  "Education, healthcare, child welfare and women's welfare are interconnected areas of social development. Progress in one area can support positive change in others.":
    "शिक्षा, स्वास्थ्य सेवा, बाल कल्याण आ महिला कल्याण सामाजिक विकासक परस्पर जुड़ल क्षेत्र अछि। एकटा क्षेत्रक प्रगति आन क्षेत्रमे सकारात्मक बदलावकेँ सहयोग द' सकैत अछि।",
  "Aman Mithila Seva Foundation aims to work towards these areas through planned social welfare initiatives across India.":
    "अमन मिथिला सेवा फाउंडेशन भारत भरिमे नियोजित समाज कल्याण पहलसभक माध्यमे एहि क्षेत्रसभमे काज करबाक लक्ष्य रखैत अछि।",
  "Why Access to Education Matters for Every Child": "हर बच्चा लेल शिक्षाक पहुँच किएक जरूरी अछि",
  "Understanding how accessible, inclusive and supportive learning environments can help children build a stronger future.":
    "सुलभ, समावेशी आ सहयोगी शिक्षण वातावरण बच्चासभकेँ मजबूत भविष्य बनेबामे कोना मदद करैत अछि, से बुझू।",
  "Education creates opportunities": "शिक्षा अवसर बनबैत अछि",
  "Education gives children the knowledge and skills to understand the world around them. It can help them develop confidence, communicate effectively and make informed decisions.":
    "शिक्षा बच्चासभकेँ अपन आसपासक दुनिया बुझबाक ज्ञान आ कौशल दैत अछि। ई आत्मविश्वास, प्रभावी संवाद आ सोचि-समझि निर्णय लेबाक क्षमता बढ़ेबामे मदद क' सकैत अछि।",
  "Access to education should not depend on a child's background, location or economic circumstances.":
    "शिक्षाक पहुँच बच्चाक पृष्ठभूमि, स्थान वा आर्थिक स्थितिपर निर्भर नहि होयबाक चाही।",
  "Learning beyond the classroom": "कक्षासँ बाहर सेहो सीखब",
  "A supportive learning environment includes more than textbooks and classrooms. Encouragement, safety, curiosity and access to learning resources all contribute to a child's development.":
    "सहयोगी शिक्षण वातावरण केवल किताब आ कक्षातक सीमित नहि अछि। प्रोत्साहन, सुरक्षा, जिज्ञासा आ सीखबाक संसाधन तक पहुँच बच्चाक विकासमे योगदान दैत अछि।",
  "Families, educators and communities can work together to encourage regular learning and help children overcome barriers to education.":
    "परिवार, शिक्षक आ समुदाय नियमित सीखबाक प्रोत्साहन देबाक आ बच्चासभक शिक्षाक बाधा दूर करबाक लेल संगहि काज क' सकैत छथि।",
  "A commitment to educational welfare": "शैक्षिक कल्याणक प्रति प्रतिबद्धता",
  "Educational welfare is one of the focus areas of Aman Mithila Seva Foundation. The foundation intends to explore initiatives that support learning opportunities and educational inclusion.":
    "शैक्षिक कल्याण अमन मिथिला सेवा फाउंडेशनक कार्यक्षेत्रमे सँ एक अछि। फाउंडेशन सीखबाक अवसर आ शैक्षिक समावेशनकेँ सहयोग देनिहार पहलसभक संभावना देखय चाहैत अछि।",
  "Community Health: The Foundation of Wellbeing": "सामुदायिक स्वास्थ्य: कल्याणक आधार",
  "A look at awareness, prevention and the importance of making healthcare information easier to understand.":
    "जागरूकता, रोकथाम आ स्वास्थ्य जानकारीकेँ सहज रूपेँ बुझबाक महत्वपर एक नजर।",
  "Health is part of everyday life": "स्वास्थ्य रोजमर्रा जीवनक हिस्सा अछि",
  "Health and wellbeing influence how individuals learn, work and participate in their communities. Access to reliable health information can help people make informed choices.":
    "स्वास्थ्य आ कल्याण व्यक्ति केना सीखैत, काज करैत आ समुदायमे भाग लैत छथि, एहि पर असर करैत अछि। भरोसेमंद स्वास्थ्य जानकारी लोकसभकेँ सोचि-समझि विकल्प चुनयमे मदद करैत अछि।",
  "Awareness, timely medical guidance and appropriate healthcare services all have an important role in community wellbeing.":
    "जागरूकता, समय पर चिकित्सा सलाह आ उचित स्वास्थ्य सेवा—ई सभ सामुदायिक कल्याणमे महत्वपूर्ण भूमिका निभबैत अछि।",
  "The role of awareness": "जागरूकताक भूमिका",
  "Clear and accessible information can help communities better understand preventive healthcare, hygiene and the importance of seeking qualified medical advice when needed.":
    "स्पष्ट आ सुलभ जानकारी समुदायसभकेँ रोकथाम आधारित स्वास्थ्य सेवा, स्वच्छता आ जरूरत पड़लापर योग्य चिकित्सा सलाह लेबाक महत्व नीक जकाँ बुझयमे मदद करैत अछि।",
  "Health awareness activities should be responsible, evidence-informed and respectful of individual circumstances.":
    "स्वास्थ्य जागरूकता गतिविधि जिम्मेदार, प्रमाण आधारित आ प्रत्येक व्यक्तिक परिस्थिति प्रति सम्मानपूर्ण होयबाक चाही।",
  "Healthcare is a proposed focus area of Aman Mithila Seva Foundation. The foundation aims to explore responsible initiatives that contribute to awareness and access to healthcare support.":
    "स्वास्थ्य सेवा अमन मिथिला सेवा फाउंडेशनक प्रस्तावित कार्यक्षेत्र अछि। फाउंडेशन जागरूकता आ स्वास्थ्य सहयोग तक पहुँच बढ़ेबाक जिम्मेदार पहलसभक संभावना देखय चाहैत अछि।",
  "Celebrating the Cultural Heritage of Mithila": "मिथिलाक सांस्कृतिक धरोहरक उत्सव",
  "Discover the importance of preserving Mithila's artistic traditions, cultural expressions and community knowledge.":
    "मिथिलाक कलात्मक परंपरा, सांस्कृतिक अभिव्यक्ति आ सामुदायिक ज्ञान बचेनाइ किएक जरूरी अछि, से जानू।",
  "A rich cultural identity": "समृद्ध सांस्कृतिक पहिचान",
  "Mithila is associated with a distinctive cultural identity expressed through art, traditions, language, stories and community practices.":
    "मिथिलाक विशिष्ट सांस्कृतिक पहिचान कला, परंपरा, भाषा, कथा आ सामुदायिक रीति-रिवाजमे देखाइत अछि।",
  "Cultural heritage connects generations. It helps communities understand their roots while sharing their traditions with a wider audience.":
    "सांस्कृतिक धरोहर पीढ़ीसभकेँ जोड़ैत अछि। ई समुदायसभकेँ अपन जड़ि बुझय आ परंपरा व्यापक लोक धरि पहुँचाबयमे मदद करैत अछि।",
  "The significance of Mithila art": "मिथिला कलाक महत्व",
  "Madhubani painting is one of the best-known artistic traditions associated with the Mithila region. Its visual language includes expressive patterns, natural motifs and themes drawn from cultural life.":
    "मधुबनी चित्रकला मिथिला क्षेत्रक प्रसिद्ध कलात्मक परंपरासभमे सँ एक अछि। एकर दृश्य भाषा मे भावपूर्ण आकृति, प्राकृतिक रूपांकन आ सांस्कृतिक जीवनसँ जुड़ल विषय शामिल अछि।",
  "Supporting cultural awareness and respecting traditional knowledge can contribute to the continued appreciation of these artistic practices.":
    "सांस्कृतिक जागरूकता आ पारंपरिक ज्ञानक सम्मान एहि कलात्मक परंपरासभक निरंतर सराहनामे योगदान द' सकैत अछि।",
  "Preserving heritage for future generations": "आगाँक पीढ़ी लेल धरोहर बचेनाइ",
  "Cultural preservation can involve documentation, learning opportunities, intergenerational exchange and platforms that help traditional artists and knowledge holders share their work.":
    "सांस्कृतिक संरक्षणमे दस्तावेजीकरण, सीखबाक अवसर, पीढ़ीसभक बीच ज्ञान-विनिमय आ पारंपरिक कलाकार तथा जानकार लोकसभकेँ अपन काज साझा करबाक मंच शामिल भ' सकैत अछि।",
  "Aman Mithila Seva Foundation recognises its cultural roots in the Mithila region and aims to support awareness of this heritage.":
    "अमन मिथिला सेवा फाउंडेशन मिथिला क्षेत्रमे अपन सांस्कृतिक जड़ि मानैत अछि आ एहि धरोहरक प्रति जागरूकता बढ़ेबाक लक्ष्य रखैत अछि।",
  "Supporting Women and Building Inclusive Communities": "महिलासभक सहयोग आ समावेशी समुदाय निर्माण",
  "Why dignity, equal opportunity, participation and access to resources are important for women's welfare.":
    "महिला कल्याण लेल सम्मान, समान अवसर, सहभागिता आ संसाधन तक पहुँच किएक जरूरी अछि।",
  "Inclusion begins with opportunity": "समावेशनक शुरुआत अवसरसँ",
  "Inclusive communities recognise the abilities, experiences and contributions of women. Equal access to opportunities can strengthen families, workplaces and society.":
    "समावेशी समुदाय महिलासभक क्षमता, अनुभव आ योगदानकेँ मान्यता दैत अछि। अवसरसभ तक समान पहुँच परिवार, कार्यस्थल आ समाजकेँ मजबूत क' सकैत अछि।",
  "Women's welfare includes access to education, health information, safety, participation and opportunities for personal and economic development.":
    "महिला कल्याणमे शिक्षा, स्वास्थ्य जानकारी, सुरक्षा, सहभागिता आ व्यक्तिगत तथा आर्थिक विकासक अवसर तक पहुँच शामिल अछि।",
  "The importance of support systems": "सहयोग प्रणालीक महत्व",
  "Supportive networks, accessible information and community participation can help women navigate barriers and make informed decisions.":
    "सहयोगी नेटवर्क, सुलभ जानकारी आ सामुदायिक सहभागिता महिलासभकेँ बाधा पार करय आ सोचि-समझि निर्णय लेबामे मदद क' सकैत अछि।",
  "Programmes should be designed with respect for individual needs and should encourage meaningful participation rather than making assumptions about communities.":
    "कार्यक्रम व्यक्ति विशेषक जरूरतक सम्मान करैत बनयबाक चाही आ समुदाय बारे अनुमान लगयबाक बदला सार्थक सहभागिताकेँ प्रोत्साहित करबाक चाही।",
  "Our proposed focus": "हमर प्रस्तावित कार्यक्षेत्र",
  "Women's welfare is one of the foundation's proposed focus areas. Future initiatives will be developed with attention to community needs, responsible partnerships and practical implementation.":
    "महिला कल्याण फाउंडेशनक प्रस्तावित कार्यक्षेत्रसभमे सँ एक अछि। आगाँक पहल समुदायकेँ जरूरत, जिम्मेदार साझेदारी आ व्यावहारिक कार्यान्वयन ध्यानमे राखि विकसित कएल जाएत।",
  Health: "स्वास्थ्य",
  "Promoting awareness, access to essential health information and community well-being through proposed healthcare initiatives.":
    "प्रस्तावित स्वास्थ्य पहलसभक माध्यमे जागरूकता, जरूरी स्वास्थ्य जानकारी तक पहुँच आ सामुदायिक कल्याण बढ़ायब।",
  "A healthier community begins with awareness, access to information and support for people who need it.":
    "स्वस्थ समुदायक शुरुआत जागरूकता, जानकारी तक पहुँच आ जरूरतमंद लोककेँ सहयोग देबासँ होइत अछि।",
  "Encourage awareness of preventive healthcare and healthy living.":
    "रोकथाम आधारित स्वास्थ्य सेवा आ स्वस्थ जीवनशैलीक जागरूकता बढ़ाउ।",
  "Promote access to reliable health information.": "भरोसेमंद स्वास्थ्य जानकारी तक पहुँच बढ़ाउ।",
  "Support community awareness around hygiene and sanitation.":
    "स्वच्छता आ साफ-सफाई संबंधी सामुदायिक जागरूकता बढ़ाउ।",
  "Explore initiatives that can help underserved communities connect with healthcare resources.":
    "वंचित समुदायसभकेँ स्वास्थ्य संसाधनसँ जोड़यवला पहलसभक संभावना देखू।",
  "Explore equitable access to preventive, diagnostic and affordable healthcare resources, including mobile services.":
    "मोबाइल सेवा सहित रोकथाम, जाँच आ किफायती स्वास्थ्य संसाधन तक समान पहुँचक उपाय देखू।",
  "Health awareness and education sessions.": "स्वास्थ्य जागरूकता आ शिक्षा सत्र।",
  "Community discussions on hygiene, nutrition, sanitation, maternal and child health, and preventive care.":
    "स्वच्छता, पोषण, साफ-सफाई, मातृ-बाल स्वास्थ्य आ रोकथाम आधारित देखभालपर सामुदायिक चर्चा।",
  "Information-sharing initiatives about available healthcare resources.":
    "उपलब्ध स्वास्थ्य संसाधनक जानकारी साझा करबाक पहल।",
  "Individuals from underserved communities.": "वंचित समुदायसभक व्यक्ति।",
  "Families requiring health awareness and information.":
    "स्वास्थ्य जागरूकता आ जानकारी चाहयवला परिवार।",
  "Children, women and older people who may benefit from community health education.":
    "बच्चा, महिला आ बुजुर्ग, जे सामुदायिक स्वास्थ्य शिक्षासँ लाभ उठा सकैत छथि।",
  "Encouraging learning opportunities, educational awareness and access to knowledge for children and young people.":
    "बच्चा आ युवासभ लेल सीखबाक अवसर, शैक्षिक जागरूकता आ ज्ञान तक पहुँच बढ़ायब।",
  "Education can open doors to opportunity. We aim to encourage learning, curiosity and access to knowledge.":
    "शिक्षा अवसरक दुआर खोलि सकैत अछि। हम सीखब, जिज्ञासा आ ज्ञान तक पहुँचकेँ प्रोत्साहित करय चाहैत छी।",
  "Encourage access to educational opportunities.": "शिक्षाक अवसर तक पहुँच बढ़ाउ।",
  "Promote foundational learning and curiosity.": "बुनियादी सीखब आ जिज्ञासाकेँ बढ़ावा दिअ।",
  "Support awareness of digital literacy and practical skills.":
    "डिजिटल साक्षरता आ व्यावहारिक कौशलक जागरूकता बढ़ाउ।",
  "Explore ways to reduce barriers that prevent children from learning.":
    "बच्चासभक सीखबामे बाधा बनेनिहार कारण कम करबाक उपाय देखू।",
  "Proposed educational awareness sessions.": "प्रस्तावित शैक्षिक जागरूकता सत्र।",
  "Learning-support and mentoring initiatives.": "सीखबामे सहयोग आ मार्गदर्शनक पहल।",
  "Digital literacy and basic computer awareness activities.":
    "डिजिटल साक्षरता आ बुनियादी कंप्यूटर जागरूकता गतिविधि।",
  "Children from underserved communities.": "वंचित समुदायसभक बच्चा।",
  "Students who need additional learning support.":
    "अतिरिक्त शैक्षिक सहयोग चाहयवला विद्यार्थी।",
  "Young people interested in digital and practical skills.":
    "डिजिटल आ व्यावहारिक कौशलमे रुचि रखयवला युवा।",
  "Focusing on children's safety, development, awareness and access to supportive environments.":
    "बच्चासभक सुरक्षा, विकास, जागरूकता आ सहयोगी वातावरण तक पहुँचपर ध्यान।",
  "Every child deserves dignity, safety, care and an opportunity to grow in a supportive environment.":
    "हर बच्चाकेँ सम्मान, सुरक्षा, देखभाल आ सहयोगी वातावरणमे बढ़बाक अवसर भेटबाक चाही।",
  "Promote awareness of child rights, safety and well-being.":
    "बाल अधिकार, सुरक्षा आ कल्याणक जागरूकता बढ़ाउ।",
  "Encourage access to education and healthy development.":
    "शिक्षा आ स्वस्थ विकास तक पहुँचकेँ प्रोत्साहित करू।",
  "Support awareness among families and communities.":
    "परिवार आ समुदायमे जागरूकता बढ़ाउ।",
  "Explore child-focused community support initiatives.":
    "बच्चा-केंद्रित सामुदायिक सहयोग पहलसभक संभावना देखू।",
  "Child rights and safety awareness sessions.": "बाल अधिकार आ सुरक्षा जागरूकता सत्र।",
  "Educational and developmental awareness activities.":
    "शिक्षा आ विकास संबंधी जागरूकता गतिविधि।",
  "Parent and caregiver awareness initiatives.":
    "माता-पिता आ देखभाल करयवला लोक लेल जागरूकता पहल।",
  "Families and caregivers.": "परिवार आ देखभाल करयवला लोक।",
  "Communities seeking greater awareness of child welfare and safety.":
    "बाल कल्याण आ सुरक्षा संबंधी बेसी जागरूकता चाहयवला समुदाय।",
  "Encouraging awareness, learning, dignity and opportunities that can support women's participation and well-being.":
    "महिलासभक सहभागिता आ कल्याणमे मदद करयवला जागरूकता, सीखब, सम्मान आ अवसर बढ़ायब।",
  "Stronger communities grow when women have access to knowledge, opportunity and support.":
    "महिलासभकेँ ज्ञान, अवसर आ सहयोग भेटैत अछि तखन समुदाय मजबूत होइत अछि।",
  "Encourage awareness of women's rights and available support resources.":
    "महिलासभक अधिकार आ उपलब्ध सहयोग संसाधनक जागरूकता बढ़ाउ।",
  "Promote learning and skill-development opportunities.":
    "सीखबाक आ कौशल विकासक अवसर बढ़ाउ।",
  "Support awareness around health, dignity and well-being.":
    "स्वास्थ्य, सम्मान आ कल्याण संबंधी जागरूकता बढ़ाउ।",
  "Explore initiatives that encourage women's participation and economic confidence.":
    "महिलासभक सहभागिता आ आर्थिक आत्मविश्वास बढ़ेबाक पहल देखू।",
  "Awareness sessions on rights and available support services.":
    "अधिकार आ उपलब्ध सहयोग सेवापर जागरूकता सत्र।",
  "Proposed skill-development and learning workshops.":
    "प्रस्तावित कौशल विकास आ सीखबाक कार्यशाला।",
  "Health and well-being awareness activities.":
    "स्वास्थ्य आ कल्याण जागरूकता गतिविधि।",
  "Women from underserved communities.": "वंचित समुदायसभक महिला।",
  "Women interested in learning and skill development.":
    "सीखब आ कौशल विकासमे रुचि रखयवाली महिला।",
  "Exploring community-focused support initiatives that promote dignity, inclusion and social well-being.":
    "सम्मान, समावेशन आ सामाजिक कल्याण बढ़ेबाक सामुदायिक सहयोग पहलसभक संभावना देखब।",
  "Positive social change starts with understanding community needs and working together responsibly.":
    "सकारात्मक सामाजिक बदलावक शुरुआत सामुदायिक जरूरत बुझब आ जिम्मेदारीसँ संगहि काज करबासँ होइत अछि।",
  "Encourage community participation and social responsibility.":
    "सामुदायिक सहभागिता आ सामाजिक जिम्मेदारी बढ़ाउ।",
  "Promote awareness of social welfare resources.":
    "समाज कल्याण संसाधनक जागरूकता बढ़ाउ।",
  "Explore support initiatives for vulnerable communities.":
    "असुरक्षित समुदायसभ लेल सहयोग पहलसभक संभावना देखू।",
  "Encourage collaboration with organisations working towards public welfare.":
    "जनकल्याण लेल काज करयवला संगठनसभक संग सहयोग बढ़ाउ।",
  "Community awareness and participation initiatives.":
    "सामुदायिक जागरूकता आ सहभागिताक पहल।",
  "Information-sharing about available social welfare resources.":
    "उपलब्ध समाज कल्याण संसाधनक जानकारी साझा करब।",
  "Proposed community development activities.":
    "प्रस्तावित सामुदायिक विकास गतिविधि।",
  "Underserved and vulnerable communities.":
    "वंचित आ असुरक्षित समुदाय।",
  "Families seeking information about social welfare resources.":
    "समाज कल्याण संसाधनक जानकारी चाहयवला परिवार।",
  "Community groups interested in collaborative development.":
    "सहयोगी विकासमे रुचि रखयवला सामुदायिक समूह।",
  "Explore community health camps that may include eye and dental checks or vaccination, with qualified providers and required approvals.":
    "योग्य सेवा-प्रदाताक संग आ जरूरी अनुमति ल' क' नेत्र-दंत जाँच वा टीकाकरण शामिल करयवला सामुदायिक स्वास्थ्य शिविरक संभावना देखू।",
  "Explore partnerships that could connect communities with clinics, hospitals, diagnostic facilities, mobile health services and affordable or subsidised care, subject to professional oversight and required permissions.":
    "पेशेवर निगरानी आ जरूरी अनुमति अनुसार समुदायसभकेँ क्लिनिक, अस्पताल, जाँच सुविधा, मोबाइल स्वास्थ्य सेवा आ किफायती उपचारसँ जोड़यवला साझेदारी देखू।",
  "Explore appropriate blood-donation activities with authorised blood banks and required approvals.":
    "अधिकृत रक्त बैंक आ जरूरी अनुमतिक संग उपयुक्त रक्तदान गतिविधिक संभावना देखू।",
  "The foundation intends to work with qualified healthcare professionals, institutions and community partners. Any clinical, diagnostic, vaccination, blood-donation or health-camp activity would require appropriately authorised providers, professional oversight and applicable permissions.":
    "फाउंडेशन योग्य स्वास्थ्य पेशेवर, संस्था आ सामुदायिक साझेदारक संग काज करबाक योजना रखैत अछि। चिकित्सा, जाँच, टीकाकरण, रक्तदान वा स्वास्थ्य शिविर लेल अधिकृत सेवा-प्रदाता, पेशेवर निगरानी आ लागू अनुमति जरूरी होयत।",
  "Explore literacy, remedial education, scholarships and learning materials, while encouraging digital and vocational skills and Mithila language, art and culture.":
    "साक्षरता, अतिरिक्त शिक्षा, छात्रवृत्ति आ अध्ययन सामग्रीक उपाय देखू; संगहि डिजिटल आ व्यावसायिक कौशल तथा मिथिलाक भाषा, कला आ संस्कृति बढ़ाउ।",
  "Exploration of learning material and educational resource support.":
    "सीखबाक सामग्री आ शैक्षिक संसाधन सहयोगक संभावना।",
  "Explore literacy, remedial and adult-learning initiatives with schools, libraries and community learning centres.":
    "स्कूल, पुस्तकालय आ सामुदायिक शिक्षण केंद्रक संग साक्षरता, अतिरिक्त शिक्षा आ प्रौढ़ शिक्षा पहल देखू।",
  "Explore scholarships and support for books, uniforms, study materials and other learning resources, subject to eligibility and available resources.":
    "पात्रता आ उपलब्ध संसाधन अनुसार छात्रवृत्ति, किताब, पोशाक, अध्ययन सामग्री आ अन्य शिक्षण संसाधनक सहयोग देखू।",
  "Explore vocational skills and initiatives that introduce or preserve Mithila language, art and culture through educational partnerships.":
    "शैक्षिक साझेदारीक माध्यमे व्यावसायिक कौशल तथा मिथिलाक भाषा, कला आ संस्कृति परिचय वा संरक्षण करयवला पहल देखू।",
  "The foundation aims to explore partnerships with educators, schools, volunteers and community institutions to develop responsible and accessible learning initiatives.":
    "जिम्मेदार आ सुलभ शिक्षण पहल विकसित करबाक लेल फाउंडेशन शिक्षक, स्कूल, स्वयंसेवक आ सामुदायिक संस्थासभक संग साझेदारी देखय चाहैत अछि।",
  "Explore early-childhood learning and nutrition support, including preschool or balwadi settings, alongside support for children out of school.":
    "स्कूल नहि जाइत बच्चासभक सहयोगक संग पूर्व-प्राथमिक वा बालवाड़ी स्तरपर शुरुआती शिक्षा आ पोषण सहयोग देखू।",
  "Exploration of partnerships with qualified child welfare organisations.":
    "योग्य बाल कल्याण संगठनसभक संग साझेदारीक संभावना।",
  "Explore early-childhood learning and nutrition initiatives, including preschool or balwadi settings and meal support, with qualified partners and required approvals.":
    "योग्य साझेदार आ जरूरी अनुमतिक संग पूर्व-प्राथमिक वा बालवाड़ी शिक्षा तथा भोजन सहयोग सहित शुरुआती शिक्षा आ पोषण पहल देखू।",
  "Community awareness to prevent child labour and child marriage and connect out-of-school children with appropriate education and support.":
    "बाल श्रम आ बाल विवाह रोकबाक तथा स्कूलसँ बाहर बच्चासभकेँ उचित शिक्षा आ सहयोगसँ जोड़बाक लेल सामुदायिक जागरूकता।",
  "All future child-focused activities will need to follow applicable child protection requirements, safeguarding practices and relevant laws. The foundation intends to work with appropriate experts and organisations.":
    "बच्चासभ पर केंद्रित सभ आगाँक गतिविधिमे लागू बाल संरक्षण नियम, सुरक्षा प्रक्रिया आ संबंधित कानून मानल जाएत। फाउंडेशन उचित विशेषज्ञ आ संगठनसभक संग काज करत।",
  "Encourage women's participation in self-help groups and livelihood initiatives that support economic opportunity.":
    "आर्थिक अवसर बढ़ेबाक स्वयं सहायता समूह आ आजीविका पहलमे महिलासभक सहभागिता बढ़ाउ।",
  "Promote awareness of equal opportunity and of ways to prevent gender discrimination and domestic violence, with links to appropriate support.":
    "समान अवसर आ लैंगिक भेदभाव तथा घरेलू हिंसा रोकबाक उपाय संबंधी जागरूकता, उचित सहयोग सेवासँ जोड़ैत, बढ़ाउ।",
  "Exploration of community-based livelihood and self-reliance initiatives.":
    "समुदाय आधारित आजीविका आ आत्मनिर्भरता पहलसभक संभावना।",
  "Explore support for women's self-help groups, community livelihoods and self-reliance with suitable partners.":
    "उचित साझेदारसभक संग महिला स्वयं सहायता समूह, सामुदायिक आजीविका आ आत्मनिर्भरता लेल सहयोग देखू।",
  "Develop proposed awareness sessions on equality, gender discrimination, domestic violence and available legal, health and support services, with qualified partners.":
    "योग्य साझेदारसभक संग समानता, लैंगिक भेदभाव, घरेलू हिंसा तथा उपलब्ध कानूनी, स्वास्थ्य आ सहयोग सेवापर प्रस्तावित जागरूकता सत्र बनाउ।",
  "Women seeking information about support resources and opportunities.":
    "सहयोग संसाधन आ अवसरक जानकारी चाहयवाली महिला।",
  "The foundation intends to explore partnerships with trainers, community groups and relevant organisations to develop inclusive and respectful initiatives.":
    "समावेशी आ सम्मानपूर्ण पहल विकसित करबाक लेल फाउंडेशन प्रशिक्षक, सामुदायिक समूह आ संबंधित संगठनसभक संग साझेदारी देखय चाहैत अछि।",
  "Explore disaster-relief and inclusive community support for older people, people with disabilities and people in need, excluding housing from this social-services focus.":
    "बुजुर्ग, दिव्यांगजन आ जरूरतमंद लोक लेल आपदा राहत आ समावेशी सामुदायिक सहयोग देखू; एहि सामाजिक सेवा क्षेत्रमे आवास शामिल नहि अछि।",
  "Exploration of partnerships for responsible relief and support initiatives.":
    "जिम्मेदार राहत आ सहयोग पहल लेल साझेदारीक संभावना।",
  "Explore disaster preparedness and relief initiatives with credible partners and relevant authorities, subject to available resources and applicable permissions.":
    "उपलब्ध संसाधन आ लागू अनुमतिक अधीन भरोसेमंद साझेदार आ संबंधित अधिकारीसभक संग आपदा तैयारी आ राहत पहल देखू।",
  "Explore community support for older people, people with disabilities and people in need; housing-related activities are outside this focus area.":
    "बुजुर्ग, दिव्यांगजन आ जरूरतमंद लोक लेल सामुदायिक सहयोग देखू; आवास संबंधी गतिविधि एहि कार्यक्षेत्रसँ बाहर अछि।",
  "The foundation aims to understand local needs, identify credible partners and develop initiatives based on available resources, legal requirements and community priorities.":
    "फाउंडेशन स्थानीय जरूरत बुझबाक, भरोसेमंद साझेदार चिन्हबाक आ उपलब्ध संसाधन, कानूनी आवश्यकता तथा सामुदायिक प्राथमिकताक आधारपर पहल विकसित करबाक लक्ष्य रखैत अछि।",
  "Care begins with awareness.": "देखभालक शुरुआत जागरूकतासँ।",
  "Reliable information. Qualified care. Healthier communities.":
    "भरोसेमंद जानकारी। योग्य देखभाल। स्वस्थ समुदाय।",
  "Health information can help people make informed choices.":
    "स्वास्थ्य जानकारी लोकसभकेँ सोचि-समझि विकल्प चुनयमे मदद करैत अछि।",
  "Small steps towards healthier communities.": "स्वस्थ समुदाय दिस छोट-छोट कदम।",
  "A look at the people, knowledge and partnerships that can support community well-being.":
    "सामुदायिक कल्याणमे मदद करयवला लोक, ज्ञान आ साझेदारीपर एक नजर।",
  "Awareness, information and trusted support.": "जागरूकता, जानकारी आ भरोसेमंद सहयोग।",
  "Who this work hopes to support": "ई काज ककरा सहयोग देबाक आशा रखैत अछि",
  "Health initiatives need qualified partners.": "स्वास्थ्य पहल लेल योग्य साझेदार जरूरी छथि।",
  "Healthcare professional speaking with a patient": "मरीजसँ बात करैत स्वास्थ्य पेशेवर",
  "COMMUNITY HEALTH": "सामुदायिक स्वास्थ्य",
  "Medical professional preparing healthcare resources": "स्वास्थ्य संसाधन तैयार करैत चिकित्सा पेशेवर",
  "HEALTH AWARENESS": "स्वास्थ्य जागरूकता",
  "Doctor speaking with a patient in a clinic": "क्लिनिकमे मरीजसँ बात करैत डॉक्टर",
  "PATIENT CARE": "मरीजक देखभाल",
  "Healthcare worker supporting community health": "सामुदायिक स्वास्थ्यमे सहयोग करैत स्वास्थ्यकर्मी",
  "HEALTH EDUCATION": "स्वास्थ्य शिक्षा",
  "Healthcare professional preparing for a consultation": "परामर्श लेल तैयार स्वास्थ्य पेशेवर",
  "PROFESSIONAL SUPPORT": "पेशेवर सहयोग",
  "Learning grows through opportunity.": "अवसरसँ सीखब बढ़ैत अछि।",
  "Curiosity, learning and practical skills for every learner.":
    "हर शिक्षार्थी लेल जिज्ञासा, सीखब आ व्यावहारिक कौशल।",
  "Learning opens paths to opportunity and confidence.":
    "सीखब अवसर आ आत्मविश्वासक बाट खोलैत अछि।",
  "Curiosity is where learning begins.": "जिज्ञासासँ सीखबाक शुरुआत होइत अछि।",
  "Learning spaces can encourage curiosity, confidence and new possibilities.":
    "शिक्षण स्थल जिज्ञासा, आत्मविश्वास आ नव संभावना बढ़ा सकैत अछि।",
  "Building confidence through learning.": "सीखबाक माध्यमे आत्मविश्वास बढ़ायब।",
  "Who learning initiatives hope to reach": "शिक्षण पहलसभ ककरा धरि पहुँचबाक आशा रखैत अछि",
  "Every learner deserves room to grow.": "हर शिक्षार्थीकेँ आगू बढ़बाक अवसर भेटबाक चाही।",
  "Students learning together in a classroom": "कक्षामे संगहि पढ़ैत विद्यार्थी",
  "LEARNING TOGETHER": "संगहि सीखब",
  "Books and learning materials arranged on a table": "मेज पर सजाओल किताब आ शिक्षण सामग्री",
  "KNOWLEDGE & SKILLS": "ज्ञान आ कौशल",
  "Students learning together at a table": "मेज पर संगहि पढ़ैत विद्यार्थी",
  "SHARED LEARNING": "साझा सीखब",
  "NEW POSSIBILITIES": "नव संभावना",
  "A welcoming library for study and discovery": "पढ़ाइ आ खोज लेल स्वागतयोग्य पुस्तकालय",
  "ROOM TO DISCOVER": "खोजबाक अवसर",
  "A safe, supportive environment helps children grow.":
    "सुरक्षित आ सहयोगी वातावरण बच्चासभक विकासमे मदद करैत अछि।",
  "Children and the people who care for them": "बच्चा आ हुनकर देखभाल करयवला लोक",
  "Child safety comes first.": "बच्चासभक सुरक्षा पहिने।",
  "Children sharing a positive moment together": "संगहि खुशीक पल बितबैत बच्चासभ",
  "Child enjoying a playful outdoor moment": "बाहर खेलक आनंद लैत बच्चा",
  "Children sharing a positive moment": "खुशीक पल साझा करैत बच्चासभ",
  "Opportunity grows when women have knowledge, skills and support.":
    "महिलासभ लग ज्ञान, कौशल आ सहयोग रहैत अछि तखन अवसर बढ़ैत अछि।",
  "Knowledge, skills and supportive networks can open new possibilities.":
    "ज्ञान, कौशल आ सहयोगी नेटवर्क नव संभावना खोलि सकैत अछि।",
  "Creating space for learning and participation.": "सीखब आ सहभागिता लेल अवसर बनायब।",
  "Women and communities at the heart of this work": "एहि काजक केंद्रमे महिला आ समुदाय",
  "Respect, dignity and opportunity belong together.":
    "सम्मान, गरिमा आ अवसर एक-दोसरा संग जुड़ल अछि।",
  "Women collaborating in a community group": "सामुदायिक समूहमे सहयोग करैत महिला",
  "Woman looking confidently towards the camera": "आत्मविश्वाससँ कैमरा दिस तकैत महिला",
  "Woman sharing her ideas in a professional setting": "पेशेवर माहौलमे अपन विचार साझा करैत महिला",
  "Confident woman looking towards the camera": "आत्मविश्वाससँ कैमरा दिस तकैत महिला",
  "Portrait of a woman": "महिलाक चित्र",
  "Listening, inclusion and collaboration can help communities shape meaningful support.":
    "सुनब, समावेशन आ सहयोग समुदायसभकेँ सार्थक सहयोग तय करयमे मदद क' सकैत अछि।",
  "Listen first. Build support together.": "पहिने सुनू। संगहि सहयोग बनाउ।",
  "Communities and people seeking support": "सहयोग चाहयवला समुदाय आ लोक",
  "Community work starts by listening.": "सामुदायिक काज सुनबासँ शुरू होइत अछि।",
  "Community volunteers working together": "संगहि काज करैत सामुदायिक स्वयंसेवक",
  "People discussing a community project": "सामुदायिक परियोजनापर चर्चा करैत लोक",
  "Community members gathering outdoors": "बाहर जुटल सामुदायिक सदस्य",
  "People connecting and supporting each other": "एक-दोसरसँ जुड़ैत आ सहयोग करैत लोक",
  "Volunteers helping with a community activity": "सामुदायिक गतिविधिमे मदद करैत स्वयंसेवक",
  "Exploring inclusive, community-oriented support initiatives that uphold dignity and wellbeing.":
    "सम्मान आ कल्याण बनौने रखयवला समावेशी, समुदाय-आधारित सहयोग पहलसभक संभावना देखब।",
  "02 / WHO WE ARE": "०२ / हम के छी",
  "03 / WHAT WE DO": "०३ / हम की करैत छी",
  "Our proposed work focuses on health awareness, wellbeing and helping communities connect with reliable information.":
    "हमर प्रस्तावित काज स्वास्थ्य जागरूकता, कल्याण आ समुदायकेँ भरोसेमंद जानकारीसँ जोड़बापर केंद्रित अछि।",
  "Encouraging learning opportunities and educational awareness that can help individuals grow.":
    "व्यक्तिक विकासमे मदद करयवला सीखबाक अवसर आ शैक्षिक जागरूकता बढ़ायब।",
  "Promoting women's welfare, awareness, dignity and opportunities for participation.":
    "महिला कल्याण, जागरूकता, सम्मान आ सहभागिताक अवसर बढ़ायब।",
  "Supporting proposed initiatives focused on children's wellbeing, care, protection and development.":
    "बच्चासभक कल्याण, देखभाल, सुरक्षा आ विकासपर केंद्रित प्रस्तावित पहलकेँ सहयोग देब।",
  "Compassion translated into action.": "करुणाकेँ काजमे बदलैत।",
  "Working towards inclusive social welfare and community-oriented support initiatives.":
    "समावेशी समाज कल्याण आ समुदाय-केंद्रित सहयोग पहल लेल काज।",
  "Goals guiding the programme framework": "कार्यक्रम रूपरेखाकेँ दिशा देनिहार लक्ष्य",
  "Planned activities across the focus areas": "कार्य क्षेत्रसभमे नियोजित गतिविधि",
  "Illustrative photograph related to community healthcare": "सामुदायिक स्वास्थ्य सेवासँ जुड़ल सांकेतिक तस्वीर",
  "Illustrative photograph of children learning in a classroom": "कक्षामे सीखैत बच्चासभक सांकेतिक तस्वीर",
  "Illustrative photograph of people connecting at a community gathering": "सामुदायिक मिलनमे जुड़ैत लोकसभक सांकेतिक तस्वीर",
  "Children spending time together": "संगहि समय बितबैत बच्चासभ",
  "Students learning in a classroom": "कक्षामे सीखैत विद्यार्थी",
  "Children learning and playing together": "संगहि सीखैत आ खेलैत बच्चासभ",
  "Empowering the next generation.": "आगाँक पीढ़ीकेँ सशक्त बनायब।",
  "Inspire change. Inspire education.": "बदलाव आ शिक्षाक प्रेरणा दिअ।",
  "A society built on dignity and opportunity.": "सम्मान आ अवसरपर आधारित समाज।",
  "To contribute towards an inclusive and compassionate society where people can access opportunities for education, healthcare, wellbeing and social development.":
    "एहन समावेशी आ करुणामय समाज लेल योगदान देब जतय लोकसभकेँ शिक्षा, स्वास्थ्य सेवा, कल्याण आ सामाजिक विकासक अवसर भेटय।",
  "Turning shared responsibility into action.": "साझा जिम्मेदारीकेँ काजमे बदलैत।",
  "To work towards social welfare through initiatives focused on healthcare, education, child welfare, women's welfare and other community-oriented services.":
    "स्वास्थ्य सेवा, शिक्षा, बाल कल्याण, महिला कल्याण आ अन्य समुदाय-केंद्रित सेवापर आधारित पहलसभसँ समाज कल्याण लेल काज करब।",
  "LEARNING OPENS DOORS": "सीखब अवसरक दुआर खोलैत अछि",
  "GROWING STRONGER TOGETHER": "संगहि मजबूत बनब",
  "CULTURE KEEPS US CONNECTED": "संस्कृति हमरा जोड़ने रखैत अछि",
  "Our Chairperson's keynote address at AVPN Global Conference in Hong Kong.":
    "हांगकांगमे AVPN वैश्विक सम्मेलनमे हमर अध्यक्षक मुख्य संबोधन।",
  "Leadership & Impact": "नेतृत्व आ प्रभाव",
  "When we empower families, we transform the nation.":
    "परिवारकेँ सशक्त बनबैत छी त' देश बदलैत छी।",
  "Community Development": "सामुदायिक विकास",
  "Building brighter futures through education and opportunity.":
    "शिक्षा आ अवसरक माध्यमे उज्ज्वल भविष्य बनायब।",
  "Empowering women to create stronger communities.":
    "मजबूत समुदाय बनयबाक लेल महिलासभकेँ सशक्त बनायब।",
  "Women Empowerment": "महिला सशक्तिकरण",
  "Creating healthier communities through accessible healthcare.":
    "सुलभ स्वास्थ्य सेवासँ स्वस्थ समुदाय बनायब।",
  "Healthcare, education and community welfare stories":
    "स्वास्थ्य सेवा, शिक्षा आ सामुदायिक कल्याणक कथा",
  "Stories of learning and community growth": "सीखब आ सामुदायिक विकासक कथा",
  "HEALTHIER COMMUNITIES, STRONGER FUTURES": "स्वस्थ समुदाय, मजबूत भविष्य",
  "Volunteer interest": "स्वयंसेवा संबंधी रुचि",
  "The contact service is not configured. Please try again later.":
    "संपर्क सेवा तैयार नहि अछि। कृपया बादमे फेर प्रयास करू।",
  "We couldn't send your enquiry right now. Please try again later.":
    "एखन अहाँक पूछताछ नहि पठा सकल। कृपया बादमे फेर प्रयास करू।",
  "We received an unexpected response. Please try again.":
    "अनपेक्षित जवाब भेटल। कृपया फेर प्रयास करू।",
  "Illustrative image collection": "उदाहरण लेल चित्र संग्रह",
  "These are temporary stock images used for website design. They do not represent actual foundation activities, beneficiaries or events. Replace them with approved photographs before publication.":
    "ई वेबसाइट डिजाइन लेल अस्थायी स्टॉक तस्वीर अछि। ई फाउंडेशनक वास्तविक गतिविधि, लाभार्थी वा आयोजन नहि देखबैत अछि। प्रकाशित करबाक पहिने स्वीकृत तस्वीरसँ बदलू।",
  "Community Connections": "सामुदायिक जुड़ाव",
  "Learning Together": "संगहि सीखब",
  "Health and Well-being": "स्वास्थ्य आ कल्याण",
  "A Culture of Togetherness": "एकताक संस्कृति",
  "Knowledge for Tomorrow": "आगाँक लेल ज्ञान",
  "Care and Compassion": "देखभाल आ करुणा",
  "Mithila-Inspired Art": "मिथिलासँ प्रेरित कला",
  "Traditions and Creativity": "परंपरा आ रचनात्मकता",
  "People and Possibilities": "लोक आ संभावना",
  "A World of Learning": "सीखबाक दुनिया",
  "Artistic Expression": "कलात्मक अभिव्यक्ति",
  "Building Connections": "जुड़ाव बनायब",
  "An illustrative photograph representing community participation and collaboration.":
    "सामुदायिक सहभागिता आ सहयोग देखबैत उदाहरण लेल तस्वीर।",
  "An illustrative photograph representing learning and educational opportunity.":
    "सीखब आ शैक्षिक अवसर देखबैत उदाहरण लेल तस्वीर।",
  "An illustrative photograph representing healthcare awareness and well-being.":
    "स्वास्थ्य जागरूकता आ कल्याण देखबैत उदाहरण लेल तस्वीर।",
  "An illustrative photograph representing human connection and community.":
    "मानवीय जुड़ाव आ समुदाय देखबैत उदाहरण लेल तस्वीर।",
  "An illustrative photograph representing education and learning.":
    "शिक्षा आ सीखब देखबैत उदाहरण लेल तस्वीर।",
  "An illustrative photograph representing care and health awareness.":
    "देखभाल आ स्वास्थ्य जागरूकता देखबैत उदाहरण लेल तस्वीर।",
  "A temporary illustrative art image. Replace with an approved Mithila art photograph.":
    "ई अस्थायी उदाहरण लेल कला-चित्र अछि। एकरा स्वीकृत मिथिला कलाक तस्वीरसँ बदलू।",
  "A temporary illustrative art image. Replace with authentic Mithila cultural imagery.":
    "ई अस्थायी उदाहरण लेल कला-चित्र अछि। एकरा मिथिलाक असली सांस्कृतिक तस्वीरसँ बदलू।",
  "An illustrative photograph representing people coming together.":
    "लोकसभक एकसाथ अयबाक दृश्य देखबैत उदाहरण लेल तस्वीर।",
  "An illustrative photograph representing children's learning.":
    "बच्चासभक सीखब देखबैत उदाहरण लेल तस्वीर।",
  "A temporary illustrative art image. Replace with authentic Mithila artwork.":
    "ई अस्थायी उदाहरण लेल कला-चित्र अछि। एकरा असली मिथिला कलाकृतिसँ बदलू।",
  "An illustrative photograph representing community connection.":
    "सामुदायिक जुड़ाव देखबैत उदाहरण लेल तस्वीर।",
  "A Cultural Legacy": "सांस्कृतिक विरासत",
  "A celebrated visual art tradition associated with the Mithila region, known for its intricate lines, expressive figures and decorative compositions.":
    "मिथिला क्षेत्रसँ जुड़ल प्रसिद्ध दृश्य कला परंपरा, जे बारीक रेखा, भावपूर्ण आकृति आ सजावटी रचनाक लेल जानल जाइत अछि।",
  "Flowers, plants, animals and natural forms are recurring inspirations in traditional Mithila artistic expression.":
    "फूल, पौधा, पशु आ प्राकृतिक रूप पारंपरिक मिथिला कलाक बारंबार प्रेरणा होइत अछि।",
  "Regional stories, customs, celebrations and shared knowledge contribute to the cultural identity of Mithila.":
    "क्षेत्रीय कथा, रीति-रिवाज, उत्सव आ साझा ज्ञान मिथिलाक सांस्कृतिक पहिचान बनबैत अछि।",
  "What Heritage Means to Us": "हमरा लेल धरोहरक अर्थ",
  "Respecting the heritage and traditions that connect communities to their roots.":
    "समुदायकेँ जड़िसँ जोड़यवला धरोहर आ परंपराक सम्मान करब।",
  "Recognising the value of traditional art, creativity and cultural storytelling.":
    "पारंपरिक कला, रचनात्मकता आ सांस्कृतिक कथाक मूल्य बुझब।",
  "Encouraging interest in regional history, cultural knowledge and preservation.":
    "क्षेत्रीय इतिहास, सांस्कृतिक ज्ञान आ संरक्षणमे रुचि बढ़ायब।",
  "WE WOULD LOVE TO HEAR FROM YOU": "हम अहाँक बात सुनय चाहैत छी",
  "CONNECT WITH US": "हमरा संग जुड़ू",
  "VISIT US": "हमरा देखय आउ",
  "Come say hello.": "आउ, नमस्कार करू।",
  "GET IN TOUCH": "संपर्क करू",
  "Let's start a conversation.": "आउ, बातचीत शुरू करी।",
  "Have a question, an idea, or want to understand our work? We'd love to hear from you.":
    "कोनो प्रश्न वा विचार अछि, वा हमर काज बुझय चाहैत छी? अहाँक बात सुनि हमरा खुशी होयत।",
  "Write to us": "हमरा लिखू",
  "KNOW US": "हमरा जानू",
  "Discover our purpose.": "हमर उद्देश्य जानू।",
  "Learn more about our vision, our approach, and the communities we work alongside.":
    "हमर दृष्टि, दृष्टिकोण आ जाहि समुदायसभक संग हम काज करैत छी, तिनका बारेमे बेसी जानू।",
  "Where is Aman Mithila Seva Foundation registered?":
    "अमन मिथिला सेवा फाउंडेशन कतय पंजीकृत अछि?",
  "What areas does the foundation focus on?": "फाउंडेशन कोन क्षेत्रसभपर ध्यान दैत अछि?",
  "The foundation works across areas including healthcare, education, child welfare, women's welfare, and other social services, as set out in its Memorandum of Association.":
    "फाउंडेशन अपन संस्था-पत्रमे देल स्वास्थ्य सेवा, शिक्षा, बाल कल्याण, महिला कल्याण आ अन्य सामाजिक सेवाक क्षेत्रमे काज करैत अछि।",
  "Can I explore volunteering opportunities?": "की हम स्वयंसेवाक अवसर देख सकैत छी?",
  "Yes. If you are interested in contributing your time, skills, or experience, you can explore the volunteering section to learn more.":
    "हँ। जँ अहाँ अपन समय, कौशल वा अनुभव देबामे रुचि रखैत छी, त' बेसी जानबाक लेल स्वयंसेवा अनुभाग देखू।",
  "Explore volunteering": "स्वयंसेवाक अवसर देखू",
  "Can I make an online donation?": "की हम ऑनलाइन दान क' सकैत छी?",
  "Online donations are not currently enabled on this website. Please visit the donation information page for updates and further details.":
    "एहि वेबसाइटपर एखन ऑनलाइन दान चालू नहि अछि। नव जानकारी आ विवरण लेल दान जानकारी पृष्ठ देखू।",
  "Donation information": "दान संबंधी जानकारी",
  "Building Stronger Communities Through Social Service": "सामाजिक सेवासँ मजबूत समुदाय बनायब",
  "The importance of community participation": "सामुदायिक सहभागिताक महत्व",
  "Our focus": "हमर कार्यक्षेत्र",
  programme: "कार्यक्रम",
  "The foundation intends to work with qualified healthcare professionals, institutions and community partners. Any medical service or health camp would require appropriate professional oversight and permissions.":
    "फाउंडेशन योग्य स्वास्थ्य पेशेवर, संस्था आ सामुदायिक साझेदारक संग काज करबाक योजना रखैत अछि। कोनो चिकित्सा सेवा वा स्वास्थ्य शिविर लेल उचित पेशेवर निगरानी आ अनुमति जरूरी होयत।",
  "Planned Programme": "नियोजित कार्यक्रम",
  "Explore Our Objectives": "हमर उद्देश्य देखू",
  "About this focus area": "एहि कार्यक्षेत्रक बारेमे",
  "Our objectives": "हमर उद्देश्य",
  "What We Aim to Work Towards": "हम जाहि दिशा मे काज करय चाहैत छी",
  "These objectives describe the intended direction of this programme, not completed outcomes.":
    "ई उद्देश्य कार्यक्रमक प्रस्तावित दिशा बतबैत अछि, पूरा भेल परिणाम नहि।",
  "Activities are indicative and subject to planning, resources, partnerships and applicable approvals.":
    "ई गतिविधि सांकेतिक अछि आ योजना, संसाधन, साझेदारी तथा लागू अनुमतिपर निर्भर करत।",
  "Intended reach": "लक्षित पहुँच",
  "The groups listed here represent the intended focus of the programme. They are not a record of current beneficiaries.":
    "एतय देल समूह कार्यक्रमक लक्षित क्षेत्र बतबैत अछि, वर्तमान लाभार्थीक सूची नहि।",
  "Our commitment": "हमर प्रतिबद्धता",
  "We aim to develop initiatives with care, transparency and respect for the communities they are intended to serve. Programme activities will be undertaken only when the necessary planning, resources and requirements are in place.":
    "हम सेवा पाबयवला समुदायसभक प्रति देखभाल, पारदर्शिता आ सम्मान रखैत पहल विकसित करय चाहैत छी। जरूरी योजना, संसाधन आ शर्त पूरा भेलापर मात्र कार्यक्रम गतिविधि शुरू होयत।",
  "Working together": "संगहि काज करब",
  "Explore more": "आओर देखू",
  "Other Focus Areas": "अन्य कार्यक्षेत्र",
  "View All Programmes": "सभ कार्यक्रम देखू",
  "Stay connected": "जुड़ल रहू",
  "Show slide": "स्लाइड देखाउ",
  "Healthcare & Well-being programme": "स्वास्थ्य सेवा आ कल्याण कार्यक्रम",
  "Education & Learning programme": "शिक्षा आ सीखबाक कार्यक्रम",
  "Child Welfare & Development programme": "बाल कल्याण आ विकास कार्यक्रम",
  "Women's Welfare & Empowerment programme": "महिला कल्याण आ सशक्तिकरण कार्यक्रम",
  "Community Development & Social Services programme": "सामुदायिक विकास आ सामाजिक सेवा कार्यक्रम",
  "Contact Aman Mithila Seva Foundation to discuss its purpose and proposed areas of work.":
    "अमन मिथिला सेवा फाउंडेशनक उद्देश्य आ प्रस्तावित कार्यक्षेत्रपर चर्चा करबाक लेल संपर्क करू।",
  "Understand community needs and develop initiatives around real priorities.":
    "सामुदायिक जरूरत बुझू आ वास्तविक प्राथमिकताक आधारपर पहल बनाउ।",
  "Encourage access to knowledge, information and opportunities.":
    "ज्ञान, जानकारी आ अवसर तक पहुँच बढ़ाउ।",
  "Explore ways to support dignity, participation and well-being across communities.":
    "समुदायसभमे सम्मान, सहभागिता आ कल्याण बढ़ेबाक उपाय देखू।",
  "People collaborating in a community setting": "समुदायमे सहयोग करैत लोक",
  "A group working together around a table": "मेजक चारू कात संगहि काज करैत समूह",
  "Volunteers participating in community work": "सामुदायिक काजमे भाग लैत स्वयंसेवक",
  "Healthcare professional supporting a patient": "मरीजक सहयोग करैत स्वास्थ्य पेशेवर",
  "Children participating in a group activity": "समूह गतिविधिमे भाग लैत बच्चासभ",
  "People participating in a community initiative": "सामुदायिक पहलमे भाग लैत लोक",
  "OBJECTIVE ": "उद्देश्य ",
  "Every child deserves room to grow.": "हर बच्चाकेँ बढ़बाक अवसर भेटबाक चाही।",
  "Care, safety and positive development.": "देखभाल, सुरक्षा आ सकारात्मक विकास।",
  "Children taking part in a group activity": "समूह गतिविधिमे भाग लैत बच्चासभ",
  "CHILD DEVELOPMENT": "बाल विकास",
  "SAFE SPACES": "सुरक्षित स्थान",
  "ROOM TO GROW": "विकासक अवसर",
  "CARE & CONNECTION": "देखभाल आ जुड़ाव",
  "COMMUNITY & CONNECTION": "समुदाय आ जुड़ाव",
  "DIGNITY & OPPORTUNITY": "सम्मान आ अवसर",
  "VOICE & LEADERSHIP": "आवाज आ नेतृत्व",
  DIGNITY: "सम्मान",
  OPPORTUNITY: "अवसर",
  "COMMUNITY ACTION": "सामुदायिक पहल",
  "SHARED PURPOSE": "साझा उद्देश्य",
  CONNECTION: "जुड़ाव",
  "SHARED ACTION": "साझा पहल",
  Dignity: "सम्मान",
  "Volunteer With Us": "हमर संग स्वयंसेवा करू",
  "Explore ways to contribute your time, knowledge and skills to social welfare initiatives.":
    "समाज कल्याणक पहलमे अपन समय, ज्ञान आ कौशल देबाक उपाय देखू।",
  "Explore Volunteering": "स्वयंसेवाक अवसर देखू",
  "Build a Partnership": "साझेदारी बनाउ",
  "Explore potential collaborations with organisations, institutions and community groups.":
    "संस्था, संस्थान आ सामुदायिक समूहक संग संभावित सहयोगक अवसर देखू।",
  "Support Our Mission": "हमर उद्देश्यकेँ सहयोग करू",
  "Learn about responsible ways to support the foundation and its proposed objectives.":
    "फाउंडेशन आ एकर प्रस्तावित उद्देश्यसभकेँ जिम्मेदारीपूर्वक सहयोग देबाक तरीका जानू।",
  "Donation Information": "दान संबंधी जानकारी",
  "Approach people and communities with dignity, empathy and respect.":
    "लोक आ समुदायसँ सम्मान, सहानुभूति आ आदरक संग जुड़ू।",
  "Communicate clearly about plans, responsibilities and verified activities.":
    "योजना, जिम्मेदारी आ सत्यापित गतिविधिसभक बारेमे स्पष्ट जानकारी दिअ।",
  "Encourage meaningful participation and responsible collaboration.":
    "अर्थपूर्ण सहभागिता आ जिम्मेदार सहयोगकेँ प्रोत्साहित करू।",
  Transparency: "पारदर्शिता",
  "Shared Responsibility": "साझा जिम्मेदारी",
  "5 min read": "पढ़यमे 5 मिनट",
  "4 min read": "पढ़यमे 4 मिनट",
  "6 min read": "पढ़यमे 6 मिनट",
  "Promoting health awareness, nutrition and wellbeing for individuals and families.":
    "व्यक्ति आ परिवार लेल स्वास्थ्य जागरूकता, पोषण आ कल्याण बढ़ायब।",
  "Supporting access to learning opportunities and helping children build a brighter future.":
    "सीखबाक अवसर धरि पहुँचमे सहयोग आ बच्चासभक उज्ज्वल भविष्य गढ़ब।",
  "Encouraging safe environments, care and protection for children and vulnerable communities.":
    "बच्चासभ आ संवेदनशील समुदाय लेल सुरक्षित वातावरण, देखभाल आ संरक्षणकेँ प्रोत्साहित करब।",
  "Supporting community connection, inclusion and access to essential social services.":
    "सामुदायिक जुड़ाव, समावेशन आ जरूरी सामाजिक सेवासभ धरि पहुँचमे सहयोग देब।",
  "Supporting dignity, inclusion and opportunities for women and stronger communities.":
    "महिलासभक सम्मान, समावेशन आ अवसर तथा मजबूत समुदायकेँ सहयोग देब।",
  "One-time": "एक बेर",
  Monthly: "मासिक",
  "Learn about the mission": "उद्देश्यक बारेमे जानू",
  "Understand the foundation's work and the communities it aims to support.":
    "फाउंडेशनक काज आ जाहि समुदायकेँ ई सहयोग देबाक लक्ष्य रखैत अछि, से बुझू।",
  "Explore the foundation": "फाउंडेशनक बारेमे देखू",
  "Offer your time": "अपन समय दिअ",
  "Read about volunteering and consider sharing your time, skills, or experience.":
    "स्वयंसेवाक बारेमे पढ़ू आ अपन समय, कौशल वा अनुभव देबाक विचार करू।",
  "Volunteer with us": "हमर संग स्वयंसेवा करू",
  "Explore a partnership": "साझेदारीक संभावना देखू",
  "See how organisations and groups can connect with the foundation.":
    "संस्था आ समूह फाउंडेशनसँ कोना जुड़ि सकैत अछि, से देखू।",
  "View partnerships": "साझेदारी देखू",
  "Verify the organisation's official identity.": "संगठनक आधिकारिक पहचान सत्यापित करू।",
  "Review relevant registrations and permissions.": "संबंधित पंजीकरण आ अनुमति जाँचू।",
  "Use only officially confirmed communication channels.":
    "केवल आधिकारिक रूपसँ पुष्टि कएल संचार माध्यमक उपयोग करू।",
  "Request and retain appropriate transaction records.":
    "उचित लेनदेन रिकॉर्ड मंगाउ आ सुरक्षित राखू।",
  "Creating pathways to knowledge and opportunity": "ज्ञान आ अवसर धरि पहुँचबाक बाट बनायब",
  "Encouraging awareness and access to care": "जागरूकता आ देखभाल तक पहुँच बढ़ायब",
  "Supporting a nurturing environment for children": "बच्चासभ लेल पोषणकारी वातावरणकेँ सहयोग देब",
  "Encouraging participation and collective progress": "सहभागिता आ सामूहिक प्रगति बढ़ायब",
  "Working Towards a More": "बेसी समावेशी",
  "Inclusive Tomorrow": "भविष्यक दिशा मे",
  "We aim to contribute to social well-being through proposed initiatives in healthcare, education, child welfare, women's welfare and community development.":
    "हम स्वास्थ्य सेवा, शिक्षा, बाल कल्याण, महिला कल्याण आ सामुदायिक विकासक प्रस्तावित पहलसभसँ सामाजिक कल्याणमे योगदान देबय चाहैत छी।",
  "Community portrait": "समुदायक चित्र",
  "Illustrative imagery · Swipe or use the arrows to explore":
    "उदाहरण लेल चित्र · देखबाक लेल स्वाइप करू वा तीर बटन दबाउ",
  "People discussing ideas and working together": "विचारपर चर्चा आ संगहि काज करैत लोक",
  "Show image": "तस्वीर देखाउ",
  "AMAN MITHILA SEVA FOUNDATION": "अमन मिथिला सेवा फाउंडेशन",
  "OUR STORY": "हमर कथा",
  "ORGANIZATION PROFILE": "संगठनक परिचय",
  "An overview of the foundation's organizational identity and registered information.":
    "फाउंडेशनक संगठनात्मक पहचान आ पंजीकरण जानकारीक परिचय।",
  "Legal Name": "कानूनी नाम",
  "Organization Type": "संगठनक प्रकार",
  "Section 8 company limited by guarantee, without share capital":
    "शेयर पूँजी बिना गारंटी द्वारा सीमित सेक्शन 8 कंपनी",
  "Incorporation Date": "स्थापना तिथि",
  "Corporate Identity Number": "कॉर्पोरेट पहचान संख्या",
  "Area of Operation": "कार्य क्षेत्र",
  "Member Guarantee": "सदस्य गारंटी",
  "Up to INR 10,000 per member in the event of winding up":
    "संस्था बंद होयबाक स्थिति मे प्रति सदस्य अधिकतम INR 10,000",
  "OUR PURPOSE": "हमर उद्देश्य",
  "Our purpose is grounded in the belief that every individual deserves dignity, opportunity and support.":
    "हमर उद्देश्य एहि विश्वासपर आधारित अछि जे हर व्यक्तिकेँ सम्मान, अवसर आ सहयोग भेटबाक चाही।",
  "OUR OBJECTIVES": "हमर उद्देश्यसभ",
  "Promote healthcare services and awareness, including prevention, maternal and child health, nutrition and sanitation.":
    "रोकथाम, मातृ-बाल स्वास्थ्य, पोषण आ साफ-सफाई सहित स्वास्थ्य सेवा आ जागरूकता बढ़ायब।",
  "Support education, literacy, scholarships, skills training and preservation of Mithila's language, art and culture.":
    "शिक्षा, साक्षरता, छात्रवृत्ति, कौशल प्रशिक्षण तथा मिथिलाक भाषा, कला आ संस्कृतिक संरक्षणमे सहयोग देब।",
  "Promote children's welfare, protection, education and development, including action against child labour and child marriage.":
    "बाल श्रम आ बाल विवाह रोकबाक प्रयास सहित बच्चासभक कल्याण, सुरक्षा, शिक्षा आ विकास बढ़ायब।",
  "Promote women's equality and welfare through skills, livelihoods, self-help groups and awareness.":
    "कौशल, आजीविका, स्वयं सहायता समूह आ जागरूकताक माध्यमे महिलासभक समानता आ कल्याण बढ़ायब।",
  "Carry out social services excluding housing, including disaster relief and support for older people, people with disabilities and people in need.":
    "आवास छोड़ि अन्य सामाजिक सेवा, जाहिमे आपदा राहत आ बुजुर्ग, दिव्यांगजन तथा जरूरतमंद लोककेँ सहयोग शामिल अछि।",
  "OUR FOCUS AREAS": "हमर कार्यक्षेत्र",
  "Our areas of focus reflect important social priorities and the foundation's intended contribution to community welfare.":
    "हमर कार्यक्षेत्र महत्वपूर्ण सामाजिक प्राथमिकता आ सामुदायिक कल्याणमे फाउंडेशनक प्रस्तावित योगदान देखबैत अछि।",
  "Five areas of focus. One shared commitment to a better society.":
    "पाँच कार्यक्षेत्र। बेहतर समाज लेल एक साझा प्रतिबद्धता।",
  "HEALTH & WELL-BEING": "स्वास्थ्य आ कल्याण",
  "KNOWLEDGE & OPPORTUNITY": "ज्ञान आ अवसर",
  "CHILDREN & FUTURE": "बच्चा आ भविष्य",
  "EQUALITY & EMPOWERMENT": "समानता आ सशक्तिकरण",
  "COMMUNITY & CARE": "समुदाय आ देखभाल",
  "Promoting healthcare services and awareness through health camps, maternal and child care, nutrition, sanitation and disease prevention.":
    "स्वास्थ्य शिविर, मातृ-बाल देखभाल, पोषण, साफ-सफाई आ रोग रोकथाम द्वारा स्वास्थ्य सेवा आ जागरूकता बढ़ायब।",
  "Supporting literacy, scholarships, digital learning, vocational skills and preservation of Mithila's language, art and culture.":
    "साक्षरता, छात्रवृत्ति, डिजिटल शिक्षा, व्यावसायिक कौशल आ मिथिलाक भाषा, कला-संस्कृतिक संरक्षणमे सहयोग देब।",
  "Promoting children's protection, education, nutrition and development, including prevention of child labour and child marriage.":
    "बाल श्रम आ बाल विवाह रोकबाक प्रयास सहित बच्चासभक सुरक्षा, शिक्षा, पोषण आ विकास बढ़ायब।",
  "Encouraging equality, skills, livelihoods, self-help groups and legal and health awareness.":
    "समानता, कौशल, आजीविका, स्वयं सहायता समूह तथा कानूनी आ स्वास्थ्य जागरूकता बढ़ायब।",
  "Supporting disaster relief, older people, people with disabilities and communities in need through social services.":
    "सामाजिक सेवाक माध्यमे आपदा राहत, बुजुर्ग, दिव्यांगजन आ जरूरतमंद समुदायकेँ सहयोग देब।",
  "OUR LEADERSHIP": "हमर नेतृत्व",
  "Meet the first directors named in the company's Articles of Association.":
    "कंपनीक संस्था नियमावलीमे नामित पहिल निदेशकसभसँ परिचित होऊ।",
  "First Director": "पहिल निदेशक",
  "Official photographs and biographies can be added after approval from the directors.":
    "निदेशकसभक स्वीकृतिक बाद आधिकारिक तस्वीर आ जीवनी जोड़ल जा सकैत अछि।",
  "OUR CORE VALUES": "हमर मूल मूल्य",
  "Our values shape the way we approach people, communities and our responsibility towards society.":
    "हमर मूल्य लोक, समुदाय आ समाज प्रति जिम्मेदारी निभेबाक हमर तरीका तय करैत अछि।",
  Compassion: "करुणा",
  "Approaching social welfare with empathy, care and respect for people.":
    "सहानुभूति, देखभाल आ लोकक सम्मानक संग समाज कल्याणक काज करब।",
  Integrity: "ईमानदारी",
  "Valuing honesty, accountability and responsible organizational conduct.":
    "ईमानदारी, जवाबदेही आ जिम्मेदार संगठनात्मक आचरणकेँ महत्व देब।",
  Inclusion: "समावेशन",
  "Respecting people and communities from different backgrounds.":
    "अलग-अलग पृष्ठभूमिक लोक आ समुदायसभक सम्मान करब।",
  Service: "सेवा",
  "Keeping community welfare and social responsibility at the centre of our purpose.":
    "सामुदायिक कल्याण आ सामाजिक जिम्मेदारीकेँ अपन उद्देश्यक केंद्रमे रखब।",
  Learning: "सीखब",
  "Encouraging knowledge, awareness and continuous improvement.":
    "ज्ञान, जागरूकता आ निरंतर सुधारकेँ प्रोत्साहित करब।",
  "Recognizing the value, rights and dignity of every individual.":
    "हर व्यक्तिक मूल्य, अधिकार आ सम्मानकेँ मान्यता देब।",
  "OUR GEOGRAPHIC SCOPE": "हमर भौगोलिक कार्यक्षेत्र",
  "Aman Mithila": "अमन मिथिला",
  "Seva Foundation": "सेवा फाउंडेशन",
  "New Delhi, India": "नई दिल्ली, भारत",
  "Privacy Policy": "गोपनीयता नीति",
  "Terms & Conditions": "नियम आ शर्त",
  "All rights reserved.": "सभ अधिकार सुरक्षित।",
};

type LanguageContextValue = {
  language: SiteLanguage;
  setLanguage: (language: SiteLanguage) => void;
  t: (text: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function translateText(text: string, language: SiteLanguage): string {
  if (language === "hi") return hindiTranslations[text] ?? text;
  if (language === "mai") return maithiliTranslations[text] ?? text;
  return text;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<SiteLanguage>("en");
  const [hasLoadedPreference, setHasLoadedPreference] = useState(false);

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("site-language");
    if (savedLanguage === "hi" || savedLanguage === "mai" || savedLanguage === "en") {
      setLanguage(savedLanguage);
    }
    setHasLoadedPreference(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedPreference) return;

    window.localStorage.setItem("site-language", language);
    document.documentElement.lang = language;
  }, [hasLoadedPreference, language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (text: string) => translateText(text, language),
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }
  return context;
}
