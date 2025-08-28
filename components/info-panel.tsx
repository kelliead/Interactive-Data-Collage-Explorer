"use client"

import { X, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

interface InfoPanelProps {
  onClose: () => void
}

export function InfoPanel({ onClose }: InfoPanelProps) {
  return (
    <div className="absolute inset-0 bg-black/50 z-30 flex items-center justify-center p-4">
      {/* Added mx and mb for side/bottom space; added padding inside */}
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col
                      mx-4 md:mx-8 mb-8 md:mb-12 p-4 md:p-6">
        {/* Header */}
        <div className="pb-4 md:pb-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">About This Project</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            aria-label="Close info panel"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto overscroll-contain pr-1">
          <div className="py-6 space-y-6">
            <div>
              <h3 className="font-medium text-lg text-gray-900 mb-2">Interactive Data Collage</h3>
              <p className="text-gray-700 leading-relaxed">
                This interactive version of the data collage is our attempt to make the results of our handmade analysis 
                legible for people outside the project, as a companion to the two forthcoming papers detailing our results [1] 
                and method [2]. By clicking on the map points in the collage, you can read the metadata journal entry that was 
                written when each piece of imagery was crafted, explaining how a particular text snippet and bit of imagery 
                tell us something about the research question: what makes imaginaries of the future actionable?
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                The journal metadata also captures in-process reflections about the collage method itself. You may explore 
                the collage thematically, by looking at pieces of imagery in proximity to each other, or chronologically 
                through the numbered map points to follow the analysis in the order in which it was crafted.
              </p>
            </div>

            <div>
              <h3 className="font-medium text-lg text-gray-900 mb-2">How to Navigate</h3>
              <ul className="text-gray-700 space-y-1">
                <li>• <strong>Drag</strong> to move around the collage</li>
                <li>• <strong>Scroll</strong> or use zoom buttons to zoom in/out</li>
                <li>• <strong>Click red dots</strong> to read research notes</li>
                <li>• Use the <strong>reset button</strong> to return to original view</li>
              </ul>
            </div>

            <div>
              <h3 className="font-medium text-lg text-gray-900 mb-2">Research Context</h3>
              <p className="text-gray-700 leading-relaxed">
                This collage is the result of the data analysis phase of a Research through Art study about “the future of work”, 
                situated in a Computer Science and Computer Supported Cooperative Work (CSCW) context. Research through Art leverages 
                artistic practice as a form of inquiry, recognizing arts-based knowledge as complimentary to traditional research practices 
                in computer science. The research is part of the project&nbsp;
                <a href="https://direc.dk/rework-the-futures-of-hybrid-work/" className="text-blue-600 underline">ReWork: The Future of Hybrid Work</a>, 
                funded by Digital Research Centre Denmark (DIREC).
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                In the study, CSCW researchers collaborated with four professional artists. Through a series of workshops, we discussed 
                the topic, our own practices, and ideas about the future. Following the workshops, the artists created “art prototypes” 
                (artistic works in progress or provocations, but not necessarily finished works of art) that explored “the future of work” 
                through their own practices, sometimes in collaboration with other creatives, industry partners, and/or researchers. 
                These art prototypes, alongside research artifacts from the ReWork project, were presented at a public event called the 
                <em> ReWork Artistic Exploratory: Research &amp; Art Exhibition (RAE)</em>, attended by about 80 people, including academics, 
                industry professionals, artists, and members of the public. At the event, researchers collected data about people’s 
                thoughts, fears, hopes, and ideas in relation to both the artworks and research artifacts. Data included 32 structured 
                mini-interviews, 6 semi-structured interviews (20–40 minutes each), photographs, polling, print materials, artifacts, 
                and researcher memos.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                Beyond gathering perspectives on “the future of work,” we also examined how people connect—or struggle to connect—with 
                abstract topics such as “the future of [something]” through art. This raised our key research question: 
                <em> “What makes imaginaries of the future actionable and available in everyday reality?”</em> [1].
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                To analyze this rich and imaginative dataset, we applied an arts-based method we call "Data Collaging" [2]. 
                The approach involved: 
              </p>
              <ol className="list-decimal list-inside text-gray-700 leading-relaxed mt-2 space-y-1">
                <li>Gathering all data in material form (printed transcripts and visual media)</li>
                <li>Listening to interview audio and cutting text snippets aligned with the research question</li>
                <li>Visually interpreting snippets by collaging imagery and text (prioritizing connotation over denotation)</li>
                <li>Gluing imagery to canvas to organically develop a thematic map</li>
                <li>Documenting the process in metadata (journals, photos, reflective conversations, and an index linking metadata to primary data)</li>
              </ol>
              <p className="text-gray-700 leading-relaxed mt-4">
                Through this process, the collage came to embody multiple layers of information: text snippets, interpretive imagery, 
                thematic mapping, and metadata. The accompanying journal is especially significant, as it details and explains each 
                piece of imagery, its placement in the thematic map, and its relation to the research question—serving as the key that 
                makes the abstract imagery legible and meaningful after the fact.
              </p>
            </div>

            <div>
              <h3 className="font-medium text-lg text-gray-900 mb-2">Related Publications</h3>

              <div className="space-y-2 text-sm">
                <p className="text-gray-800">Publications from this study:</p>

                <a
                  href="/files/Sliding_Doors_Protopia_final-draft.pdf"
                  download
                  className="flex items-start text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="w-3 h-3 mr-1 mt-0.5" />
                  <span>
                    [1] Kellie Dunn and Pernille Bjørn. 2025. <em>Sliding Doors: Protopian Imaginaries of the Future of Work.</em>
                    (Journal article, submitted; under review)
                  </span>
                </a>

                <a
                  href="/files/Tangible%20Embodied%20Data%20Analysis%20pictorial%20-%20DRAFT.pdf"
                  download
                  className="flex items-start text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="w-3 h-3 mr-1 mt-0.5" />
                  <span>
                    [2] Kellie Dunn. 2025. <em>Tangible Embodied Data Analysis: Crafting Research Through Art Data.</em>
                    (Pictorial, submitted; under review)
                  </span>
                </a>

                <p className="text-gray-800 pt-2">Other related publications:</p>

                <a
                  href="https://doi.org/10.1007/s10606-025-09522-4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="w-3 h-3 mr-1 mt-0.5" />
                  <span>
                    Kellie Dunn and Pernille Bjørn. 2025. <em>Boundary Rogues in Cooperative Research Through Art: Keep That Potato Rolling.</em>
                    <span className="whitespace-nowrap"> Computer Supported Cooperative Work (CSCW): 1–47.</span>
                  </span>
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <h3 className="font-medium text-lg text-gray-900 mb-2">Credits</h3>
              <p className="text-sm text-gray-600">
                <strong>Research &amp; Analysis:</strong> Kellie Anne Dunn
                <br />
                <strong>Supervision:</strong> Pernille Bjørn
                <br />
                <strong>Technical Development:</strong> Afnan Jasim
                <br />
                <strong>Institution:</strong> University of Copenhagen
              </p>

              <p className="text-sm text-gray-600 mt-3">
                <strong>Artist collaborators whose work can be seen in the collage:</strong>
                <br />
                Stine Deja (<em>Tomorrow’s Heads</em>)
                <br />
                Line Finderup Jensen (<em>Multiviews</em>)
                <br />
                Jakob la Cour (<em>Enchanted Amplifier</em>)
                <br />
                Mirabelle Jones (<em>Artificial Intimacy</em>)
              </p>

              <p className="text-sm text-gray-600 mt-3">
                <strong>Special thanks also to:</strong> Lise Bruun, Juliane Busboom, Atul Chaudhary, Sean Chew, 
                Melanie Duckert, Julia Kleinau, Qianqian Mu, Majken Overgaard, Athina Panotoupoulou, Barbara Scherfig, 
                Irina Shklovski, Kulturværftet, the UCPH Lighthouse, Digital Research Centre Denmark, and the Human 
                Centred Computing section of the Department of Computer Science at UCPH.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
