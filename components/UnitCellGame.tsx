
import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface UnitCellGameProps {
    onClose: () => void;
}

interface AtomDef {
    x: number;
    y: number;
    z: number;
    type: 'corner' | 'face' | 'body' | 'edge' | 'tetra' | 'octa' | 'hcp-corner' | 'hcp-face' | 'hcp-mid';
    element: string;
    contribution: number;
    visible?: boolean; // For Level 4 blind mode
}

interface LevelConfig {
    id: number;
    name: string;
    structureType: 'cubic' | 'hexagonal';
    atoms: AtomDef[];
    targetZ: number;
    targetCN: number;
    difficulty: number;
    hint: string;
}

// --- Helpers ---

const createAtom = (x: number, y: number, z: number, type: AtomDef['type'], element: string, visible = true): AtomDef => {
    let contribution = 1;
    switch(type) {
        case 'corner': contribution = 1/8; break;
        case 'face': contribution = 1/2; break;
        case 'edge': contribution = 1/4; break;
        case 'body': contribution = 1; break;
        case 'tetra': contribution = 1; break;
        case 'octa': contribution = 1; break;
        case 'hcp-corner': contribution = 1/6; break;
        case 'hcp-face': contribution = 1/2; break;
        case 'hcp-mid': contribution = 1; break;
    }
    return { x, y, z, type, element, contribution, visible };
};

const getContributionText = (type: AtomDef['type']): string => {
    switch(type) {
        case 'corner': return '顶点 (1/8)';
        case 'face': return '面心 (1/2)';
        case 'body': return '体心 (1)';
        case 'edge': return '棱心 (1/4)';
        case 'tetra': return '四面体空隙 (1)';
        case 'octa': return '八面体空隙 (1)';
        case 'hcp-corner': return '六方顶点 (1/6)';
        case 'hcp-face': return '六方面心 (1/2)';
        case 'hcp-mid': return '内部 (1)';
        default: return '?';
    }
};

const ELEMENT_COLORS: Record<string, number> = {
    'A': 0x3b82f6, 'B': 0xef4444, 'Na': 0x8b5cf6, 'Cl': 0x22c55e, 
    'Cs': 0xeab308, 'Zn': 0x6366f1, 'S': 0xfacc15, 'Ca': 0x94a3b8, 
    'F': 0x38bdf8, 'C': 0x1f2937, 'O': 0xf43f5e
};

// --- Level Definitions ---

const LEVELS: LevelConfig[] = [
    {
        id: 1, name: '简单立方 (Simple Cubic)', structureType: 'cubic', difficulty: 1, targetZ: 1, targetCN: 6,
        atoms: [
            createAtom(-1,-1,-1,'corner','A'), createAtom(1,-1,-1,'corner','A'),
            createAtom(-1,1,-1,'corner','A'), createAtom(1,1,-1,'corner','A'),
            createAtom(-1,-1,1,'corner','A'), createAtom(1,-1,1,'corner','A'),
            createAtom(-1,1,1,'corner','A'), createAtom(1,1,1,'corner','A'),
        ],
        hint: '8个顶点，每个顶点贡献1/8'
    },
    {
        id: 2, name: '体心立方 (BCC)', structureType: 'cubic', difficulty: 1, targetZ: 2, targetCN: 8,
        atoms: [
            createAtom(-1,-1,-1,'corner','A'), createAtom(1,-1,-1,'corner','A'),
            createAtom(-1,1,-1,'corner','A'), createAtom(1,1,-1,'corner','A'),
            createAtom(-1,-1,1,'corner','A'), createAtom(1,-1,1,'corner','A'),
            createAtom(-1,1,1,'corner','A'), createAtom(1,1,1,'corner','A'),
            createAtom(0,0,0,'body','A')
        ],
        hint: '8个顶点 (1/8) + 1个体心 (1)'
    },
    {
        id: 3, name: '面心立方 (FCC)', structureType: 'cubic', difficulty: 2, targetZ: 4, targetCN: 12,
        atoms: [
            createAtom(-1,-1,-1,'corner','A'), createAtom(1,-1,-1,'corner','A'),
            createAtom(-1,1,-1,'corner','A'), createAtom(1,1,-1,'corner','A'),
            createAtom(-1,-1,1,'corner','A'), createAtom(1,-1,1,'corner','A'),
            createAtom(-1,1,1,'corner','A'), createAtom(1,1,1,'corner','A'),
            createAtom(0,0,-1,'face','A'), createAtom(0,0,1,'face','A'),
            createAtom(0,-1,0,'face','A'), createAtom(0,1,0,'face','A'),
            createAtom(-1,0,0,'face','A'), createAtom(1,0,0,'face','A'),
        ],
        hint: '8个顶点 (1/8) + 6个面心 (1/2)'
    },
    {
        id: 4, name: 'FCC (盲区训练)', structureType: 'cubic', difficulty: 2, targetZ: 4, targetCN: 12,
        atoms: [
             // Visible Front/Top/Right
             createAtom(1,1,1,'corner','A'), createAtom(-1,1,1,'corner','A'), createAtom(1,-1,1,'corner','A'), createAtom(1,1,-1,'corner','A'),
             createAtom(0,0,1,'face','A'), createAtom(0,1,0,'face','A'), createAtom(1,0,0,'face','A'),
             // Hidden (visible=false) but count towards logic
             createAtom(-1,-1,-1,'corner','A', false), createAtom(1,-1,-1,'corner','A', false),
             createAtom(-1,1,-1,'corner','A', false), createAtom(-1,-1,1,'corner','A', false),
             createAtom(0,0,-1,'face','A', false), createAtom(0,-1,0,'face','A', false), createAtom(-1,0,0,'face','A', false),
        ],
        hint: '这是一个面心立方晶胞，但隐藏了背面原子。请根据对称性计算总数。'
    },
    {
        id: 5, name: '金刚石 (Diamond)', structureType: 'cubic', difficulty: 3, targetZ: 8, targetCN: 4,
        atoms: [
            createAtom(-1,-1,-1,'corner','C'), createAtom(1,-1,-1,'corner','C'), createAtom(-1,1,-1,'corner','C'), createAtom(1,1,-1,'corner','C'),
            createAtom(-1,-1,1,'corner','C'), createAtom(1,-1,1,'corner','C'), createAtom(-1,1,1,'corner','C'), createAtom(1,1,1,'corner','C'),
            createAtom(0,0,-1,'face','C'), createAtom(0,0,1,'face','C'), createAtom(0,-1,0,'face','C'), createAtom(0,1,0,'face','C'), createAtom(-1,0,0,'face','C'), createAtom(1,0,0,'face','C'),
            createAtom(-0.5,-0.5,-0.5,'tetra','C'), createAtom(0.5,0.5,-0.5,'tetra','C'), createAtom(0.5,-0.5,0.5,'tetra','C'), createAtom(-0.5,0.5,0.5,'tetra','C'),
        ],
        hint: 'FCC骨架 (Z=4) + 4个体内四面体空隙原子'
    },
    {
        id: 6, name: '氯化钠 (NaCl)', structureType: 'cubic', difficulty: 3, targetZ: 4, targetCN: 6,
        atoms: [
            // Cl (FCC)
            createAtom(-1,-1,-1,'corner','Cl'), createAtom(1,-1,-1,'corner','Cl'), createAtom(-1,1,-1,'corner','Cl'), createAtom(1,1,-1,'corner','Cl'),
            createAtom(-1,-1,1,'corner','Cl'), createAtom(1,-1,1,'corner','Cl'), createAtom(-1,1,1,'corner','Cl'), createAtom(1,1,1,'corner','Cl'),
            createAtom(0,0,-1,'face','Cl'), createAtom(0,0,1,'face','Cl'), createAtom(0,-1,0,'face','Cl'), createAtom(0,1,0,'face','Cl'), createAtom(-1,0,0,'face','Cl'), createAtom(1,0,0,'face','Cl'),
            // Na (Edges + Body)
            createAtom(0,0,0,'body','Na'),
            createAtom(0,-1,-1,'edge','Na'), createAtom(0,1,-1,'edge','Na'), createAtom(0,-1,1,'edge','Na'), createAtom(0,1,1,'edge','Na'),
            createAtom(-1,0,-1,'edge','Na'), createAtom(1,0,-1,'edge','Na'), createAtom(-1,0,1,'edge','Na'), createAtom(1,0,1,'edge','Na'),
            createAtom(-1,-1,0,'edge','Na'), createAtom(1,-1,0,'edge','Na'), createAtom(-1,1,0,'edge','Na'), createAtom(1,1,0,'edge','Na'),
        ],
        hint: '计算"公式单位"数 (Z)。即一个晶胞含多少个 Na⁺ 和 Cl⁻ (两者相等)'
    },
    {
        id: 7, name: '氯化铯 (CsCl)', structureType: 'cubic', difficulty: 3, targetZ: 1, targetCN: 8,
        atoms: [
            createAtom(-1,-1,-1,'corner','Cl'), createAtom(1,-1,-1,'corner','Cl'), createAtom(-1,1,-1,'corner','Cl'), createAtom(1,1,-1,'corner','Cl'),
            createAtom(-1,-1,1,'corner','Cl'), createAtom(1,-1,1,'corner','Cl'), createAtom(-1,1,1,'corner','Cl'), createAtom(1,1,1,'corner','Cl'),
            createAtom(0,0,0,'body','Cs')
        ],
        hint: '简单立方Cl⁻ (1/8*8) + 体心Cs⁺ (1)'
    },
    {
        id: 8, name: '闪锌矿 (ZnS)', structureType: 'cubic', difficulty: 3, targetZ: 4, targetCN: 4,
        atoms: [
             createAtom(-1,-1,-1,'corner','S'), createAtom(1,-1,-1,'corner','S'), createAtom(-1,1,-1,'corner','S'), createAtom(1,1,-1,'corner','S'),
             createAtom(-1,-1,1,'corner','S'), createAtom(1,-1,1,'corner','S'), createAtom(-1,1,1,'corner','S'), createAtom(1,1,1,'corner','S'),
             createAtom(0,0,-1,'face','S'), createAtom(0,0,1,'face','S'), createAtom(0,-1,0,'face','S'), createAtom(0,1,0,'face','S'), createAtom(-1,0,0,'face','S'), createAtom(1,0,0,'face','S'),
             createAtom(-0.5,-0.5,-0.5,'tetra','Zn'), createAtom(0.5,0.5,-0.5,'tetra','Zn'), createAtom(0.5,-0.5,0.5,'tetra','Zn'), createAtom(-0.5,0.5,0.5,'tetra','Zn'),
        ],
        hint: 'S原子做FCC堆积，Zn原子填充一半的四面体空隙'
    },
    {
        id: 9, name: '萤石 (CaF₂)', structureType: 'cubic', difficulty: 3, targetZ: 4, targetCN: 8,
        atoms: [
            createAtom(-1,-1,-1,'corner','Ca'), createAtom(1,-1,-1,'corner','Ca'), createAtom(-1,1,-1,'corner','Ca'), createAtom(1,1,-1,'corner','Ca'),
            createAtom(-1,-1,1,'corner','Ca'), createAtom(1,-1,1,'corner','Ca'), createAtom(-1,1,1,'corner','Ca'), createAtom(1,1,1,'corner','Ca'),
            createAtom(0,0,-1,'face','Ca'), createAtom(0,0,1,'face','Ca'), createAtom(0,-1,0,'face','Ca'), createAtom(0,1,0,'face','Ca'), createAtom(-1,0,0,'face','Ca'), createAtom(1,0,0,'face','Ca'),
            createAtom(-0.5,-0.5,-0.5,'tetra','F'), createAtom(0.5,-0.5,-0.5,'tetra','F'), createAtom(-0.5,0.5,-0.5,'tetra','F'), createAtom(0.5,0.5,-0.5,'tetra','F'),
            createAtom(-0.5,-0.5,0.5,'tetra','F'), createAtom(0.5,-0.5,0.5,'tetra','F'), createAtom(-0.5,0.5,0.5,'tetra','F'), createAtom(0.5,0.5,0.5,'tetra','F'),
        ],
        hint: 'Ca做FCC堆积 (Z=4)，F填充所有8个四面体空隙 (8个F)'
    },
    {
        id: 10, name: '六方最密堆积 (HCP)', structureType: 'hexagonal', difficulty: 3, targetZ: 6, targetCN: 12,
        atoms: [
            createAtom(0, 1, 0, 'hcp-face', 'A'), createAtom(0, -1, 0, 'hcp-face', 'A'),
            createAtom(1.5, 1, 0, 'hcp-corner', 'A'), createAtom(-1.5, 1, 0, 'hcp-corner', 'A'), createAtom(0.75, 1, 1.3, 'hcp-corner', 'A'), createAtom(-0.75, 1, 1.3, 'hcp-corner', 'A'), createAtom(0.75, 1, -1.3, 'hcp-corner', 'A'), createAtom(-0.75, 1, -1.3, 'hcp-corner', 'A'),
            createAtom(1.5, -1, 0, 'hcp-corner', 'A'), createAtom(-1.5, -1, 0, 'hcp-corner', 'A'), createAtom(0.75, -1, 1.3, 'hcp-corner', 'A'), createAtom(-0.75, -1, 1.3, 'hcp-corner', 'A'), createAtom(0.75, -1, -1.3, 'hcp-corner', 'A'), createAtom(-0.75, -1, -1.3, 'hcp-corner', 'A'),
            createAtom(0.75, 0, 0.43, 'hcp-mid', 'A'), createAtom(-0.75, 0, 0.43, 'hcp-mid', 'A'), createAtom(0, 0, -0.86, 'hcp-mid', 'A'),
        ],
        hint: '完整六棱柱：12个顶点(1/6) + 2个面心(1/2) + 3个内部'
    },
    {
        id: 11, name: '纤锌矿 (ZnO)', structureType: 'hexagonal', difficulty: 4, targetZ: 6, targetCN: 4,
        atoms: [
            // O atoms (HCP Lattice)
            createAtom(0, 1, 0, 'hcp-face', 'O'), createAtom(0, -1, 0, 'hcp-face', 'O'),
            createAtom(1.5, 1, 0, 'hcp-corner', 'O'), createAtom(-1.5, 1, 0, 'hcp-corner', 'O'), createAtom(0.75, 1, 1.3, 'hcp-corner', 'O'), createAtom(-0.75, 1, 1.3, 'hcp-corner', 'O'), createAtom(0.75, 1, -1.3, 'hcp-corner', 'O'), createAtom(-0.75, 1, -1.3, 'hcp-corner', 'O'),
            createAtom(1.5, -1, 0, 'hcp-corner', 'O'), createAtom(-1.5, -1, 0, 'hcp-corner', 'O'), createAtom(0.75, -1, 1.3, 'hcp-corner', 'O'), createAtom(-0.75, -1, 1.3, 'hcp-corner', 'O'), createAtom(0.75, -1, -1.3, 'hcp-corner', 'O'), createAtom(-0.75, -1, -1.3, 'hcp-corner', 'O'),
            createAtom(0.75, 0, 0.43, 'hcp-mid', 'O'), createAtom(-0.75, 0, 0.43, 'hcp-mid', 'O'), createAtom(0, 0, -0.86, 'hcp-mid', 'O'),
            // Zn atoms (Half Tetrahedral sites) - Simplified visualization
            createAtom(0, 0.5, 0, 'tetra', 'Zn'),
            createAtom(0, -0.5, 0, 'tetra', 'Zn'),
            createAtom(0.75, 0.5, 0.43, 'tetra', 'Zn'),
            createAtom(0.75, -0.5, 0.43, 'tetra', 'Zn'),
            createAtom(-0.75, 0.5, 0.43, 'tetra', 'Zn'),
            createAtom(-0.75, -0.5, 0.43, 'tetra', 'Zn')
        ],
        hint: 'O做HCP堆积，Zn填充一半四面体空隙。请按完整六棱柱计算 (Z=6)。'
    },
    {
        id: 12, name: '随机挑战 (Boss)', structureType: 'cubic', difficulty: 4, targetZ: 0, targetCN: 0,
        atoms: [],
        hint: '所有原子均位于晶胞内部，贡献值为 1'
    }
];

// ... Component Implementation ...

const UnitCellGame: React.FC<UnitCellGameProps> = ({ onClose }) => {
    const mountRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [currentLevelId, setCurrentLevelId] = useState(1);
    const [gameState, setGameState] = useState<'playing' | 'success' | 'failed'>('playing');
    const [stars, setStars] = useState(3);
    const [attempts, setAttempts] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);
    
    // Inputs
    const [inputZ, setInputZ] = useState('');
    const [inputCN, setInputCN] = useState('');
    
    // Interaction
    const [visualZ, setVisualZ] = useState(0);
    const [clickedAtoms, setClickedAtoms] = useState<Set<string>>(new Set());
    const [lastClickedInfo, setLastClickedInfo] = useState<{text: string, x: number, y: number} | null>(null);

    // Three.js References
    const sceneRef = useRef<THREE.Scene | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const controlsRef = useRef<OrbitControls | null>(null);
    const atomsGroupRef = useRef<THREE.Group | null>(null);
    const meshesRef = useRef<THREE.Mesh[]>([]);

    const currentLevel = useMemo(() => {
        if (currentLevelId === 12) {
            const count = Math.floor(Math.random() * 5) + 4;
            const atoms: AtomDef[] = [];
            for(let i=0; i<count; i++) {
                atoms.push(createAtom(
                    (Math.random()-0.5)*1.2, (Math.random()-0.5)*1.2, (Math.random()-0.5)*1.2, 
                    'body', 'A'
                ));
            }
            return {
                id: 12, name: 'Boss 挑战', structureType: 'cubic', difficulty: 4, targetZ: count, targetCN: 0,
                atoms, hint: '数清所有原子即可'
            } as LevelConfig;
        }
        return LEVELS.find(l => l.id === currentLevelId) || LEVELS[0];
    }, [currentLevelId]);

    // --- Reset State on Level Change ---
    useEffect(() => {
        setGameState('playing');
        setStars(3);
        setAttempts(0);
        setInputZ('');
        setInputCN('');
        setShowAnswer(false);
        setVisualZ(0);
        setClickedAtoms(new Set());
        setLastClickedInfo(null);
    }, [currentLevelId]);

    const handleNext = () => {
        if (currentLevelId < 12) setCurrentLevelId(p => p + 1);
        else onClose();
    };

    const handleSubmit = () => {
        if (currentLevelId === 12) {
            if (parseFloat(inputZ) === currentLevel.targetZ) setGameState('success');
            else handleFail();
            return;
        }
        
        const zOk = Math.abs(parseFloat(inputZ) - currentLevel.targetZ) < 0.1;
        const cnOk = parseInt(inputCN) === currentLevel.targetCN;
        
        if (zOk && cnOk) {
            setGameState('success');
        } else {
            handleFail();
        }
    };

    const handleFail = () => {
        setGameState('failed');
        setAttempts(p => p + 1);
        setStars(p => Math.max(1, p - 1));
    };

    const handleShowAnswer = () => {
        setInputZ(currentLevel.targetZ.toString());
        setInputCN(currentLevel.targetCN.toString());
        setShowAnswer(true);
    };

    // --- Three.js Initialization (Run Once) ---
    useEffect(() => {
        if (!mountRef.current) return;

        // 1. Scene & Camera
        // Default size, will be resized immediately by Observer
        const width = mountRef.current.clientWidth || 800;
        const height = mountRef.current.clientHeight || 600;
        
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x020617);
        sceneRef.current = scene;

        // Lower the camera slightly (y=2.5) to be more "eye level" and prevent the "looking down/sinking" feel
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        camera.position.set(5, 2.5, 5); 
        camera.lookAt(0, 0, 0);
        cameraRef.current = camera;

        // 2. Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setSize(width, height);
        // Important: Absolute positioning to ensure it strictly follows the container
        renderer.domElement.style.position = 'absolute';
        renderer.domElement.style.top = '0';
        renderer.domElement.style.left = '0';
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        mountRef.current.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // 3. Controls
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.target.set(0, 0, 0); // Force rotate around center
        controls.update();
        controlsRef.current = controls;

        // 4. Lights
        scene.add(new THREE.AmbientLight(0xffffff, 0.6));
        const dl = new THREE.DirectionalLight(0xffffff, 1);
        dl.position.set(10, 10, 10);
        scene.add(dl);

        // 5. Interaction (Raycaster)
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();

        const onClick = (e: MouseEvent) => {
            if (!rendererRef.current || !cameraRef.current) return;
            const rect = rendererRef.current.domElement.getBoundingClientRect();
            
            // Calculate mouse position in normalized device coordinates (-1 to +1) for both components
            mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            
            raycaster.setFromCamera(mouse, cameraRef.current);
            const hits = raycaster.intersectObjects(meshesRef.current);
            
            if (hits.length > 0) {
                const mesh = hits[0].object as THREE.Mesh;
                const { idx, atom } = mesh.userData;
                
                // Visual Feedback
                const originalColor = (mesh.material as THREE.MeshPhongMaterial).emissive.getHex();
                (mesh.material as THREE.MeshPhongMaterial).emissive.setHex(0xffffff);
                setTimeout(() => {
                     if (mesh.material) (mesh.material as THREE.MeshPhongMaterial).emissive.setHex(originalColor);
                }, 150);
                
                setClickedAtoms(prev => {
                    if (prev.has(idx.toString())) return prev;
                    const next = new Set(prev).add(idx.toString());
                    setVisualZ(z => z + atom.contribution);
                    return next;
                });

                // Calculate position for floating label relative to container
                const vec = mesh.position.clone().project(cameraRef.current);
                const x = (vec.x * 0.5 + 0.5) * rect.width;
                const y = (-(vec.y * 0.5) + 0.5) * rect.height;
                setLastClickedInfo({ text: getContributionText(atom.type), x, y });
            }
        };
        renderer.domElement.addEventListener('click', onClick);

        // 6. Animation Loop
        let frameId = 0;
        const animate = () => {
            frameId = requestAnimationFrame(animate);
            if (controlsRef.current) controlsRef.current.update();
            if (rendererRef.current && sceneRef.current && cameraRef.current) {
                rendererRef.current.render(sceneRef.current, cameraRef.current);
            }
        };
        animate();

        // 7. Resize Observer (Critical for layout stability)
        const ro = new ResizeObserver(entries => {
            for (let entry of entries) {
                const { width, height } = entry.contentRect;
                if (width > 0 && height > 0 && cameraRef.current && rendererRef.current) {
                    cameraRef.current.aspect = width / height;
                    cameraRef.current.updateProjectionMatrix();
                    // Update internal buffer size
                    rendererRef.current.setSize(width, height, false); 
                }
            }
        });
        ro.observe(mountRef.current);

        return () => {
            cancelAnimationFrame(frameId);
            ro.disconnect();
            if (rendererRef.current) {
                rendererRef.current.domElement.removeEventListener('click', onClick);
                rendererRef.current.dispose();
                if (mountRef.current && rendererRef.current.domElement.parentNode === mountRef.current) {
                    mountRef.current.removeChild(rendererRef.current.domElement);
                }
            }
            if (controlsRef.current) controlsRef.current.dispose();
        };
    }, []);

    // --- Level Content Update ---
    useEffect(() => {
        if (!sceneRef.current) return;

        // Clear previous meshes
        if (atomsGroupRef.current) {
            sceneRef.current.remove(atomsGroupRef.current);
            // Dispose geometry/materials to prevent leaks
            atomsGroupRef.current.traverse((child) => {
                if (child instanceof THREE.Mesh) {
                    child.geometry.dispose();
                    if (Array.isArray(child.material)) child.material.forEach((m: any) => m.dispose());
                    else child.material.dispose();
                }
            });
        }
        
        const group = new THREE.Group();
        atomsGroupRef.current = group;
        meshesRef.current = [];

        // Draw Wireframe Frame
        if (currentLevel.structureType === 'hexagonal') {
             const r = 1.5, h_ = 1;
             const pts = [];
             for(let i=0; i<=6; i++) {
                 const ang = (i/6)*Math.PI*2;
                 pts.push(new THREE.Vector3(Math.cos(ang)*r, h_, Math.sin(ang)*r));
             }
             const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
             const lineMat = new THREE.LineBasicMaterial({ color: 0x64748b });
             group.add(new THREE.Line(lineGeo, lineMat));
             
             const pts2 = pts.map(p => new THREE.Vector3(p.x, -h_, p.z));
             group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts2), lineMat));
             
             const vMat = new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.3 });
             for(let i=0; i<6; i++) {
                 const ptsV = [pts[i], pts2[i]];
                 group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(ptsV), vMat));
             }
        } else {
            const geo = new THREE.BoxGeometry(2, 2, 2);
            const edges = new THREE.EdgesGeometry(geo);
            const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x64748b }));
            group.add(line);
        }

        // Create Atoms
        const sphereGeo = new THREE.SphereGeometry(1, 32, 32);
        
        currentLevel.atoms.forEach((a, idx) => {
            if (a.visible === false) return;

            const mat = new THREE.MeshPhongMaterial({ 
                color: ELEMENT_COLORS[a.element] || 0xcccccc,
                specular: 0x111111,
                shininess: 30
            });
            const mesh = new THREE.Mesh(sphereGeo, mat);
            
            let scale = 0.25;
            if (currentLevel.structureType === 'hexagonal') scale = 0.2;
            if (['tetra', 'octa'].includes(a.type)) scale = 0.15;
            
            mesh.scale.set(scale, scale, scale);
            mesh.position.set(a.x, a.y, a.z);
            mesh.userData = { idx, atom: a };
            
            group.add(mesh);
            meshesRef.current.push(mesh);
        });

        sceneRef.current.add(group);

    }, [currentLevel]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300">
            <div className="w-full max-w-6xl h-[90vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden">
                
                {/* Left: 3D View Container */}
                <div className="flex-1 relative bg-black overflow-hidden flex flex-col min-h-[300px]" ref={containerRef}>
                    
                    {/* The Mount Point for Canvas - Absolute Fill */}
                    <div ref={mountRef} className="absolute inset-0 z-0"></div>

                    {/* HUD Overlays (z-10) */}
                    <div className="absolute top-4 left-4 z-10 pointer-events-none">
                        <div className="bg-slate-900/80 backdrop-blur border border-slate-700 px-4 py-3 rounded-xl shadow-lg">
                            <div className="text-xs text-slate-400 font-bold mb-1">LEVEL {currentLevel.id} / 12</div>
                            <h2 className="text-xl font-bold text-emerald-400">{currentLevel.name}</h2>
                            <div className="flex gap-1 mt-2">
                                {Array.from({length:4}).map((_,i) => (
                                    <div key={i} className={`h-1.5 w-6 rounded-full ${i < currentLevel.difficulty ? 'bg-red-500' : 'bg-slate-700'}`}/>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Visual Counter */}
                    <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
                        <div className="bg-black/60 backdrop-blur px-4 py-2 rounded-lg border border-slate-800 text-sm">
                            <div className="text-slate-400">已点选原子折合数 (Discovered Z)</div>
                            <div className="text-2xl font-mono font-bold text-white">{visualZ.toFixed(3).replace(/\.?0+$/,'')}</div>
                        </div>
                    </div>

                    {/* Floating Label (Strictly relative to container) */}
                    {lastClickedInfo && (
                        <div 
                            className="absolute z-20 bg-white text-black font-bold px-2 py-1 rounded text-xs pointer-events-none transform -translate-x-1/2 -translate-y-full mb-2 animate-bounce shadow-lg"
                            style={{ left: lastClickedInfo.x, top: lastClickedInfo.y }}
                        >
                            {lastClickedInfo.text}
                        </div>
                    )}

                    {/* Success Overlay */}
                    {gameState === 'success' && (
                        <div className="absolute inset-0 z-30 bg-emerald-900/90 flex flex-col items-center justify-center animate-fadeIn">
                             <div className="text-6xl mb-4">🎉</div>
                             <h3 className="text-3xl font-bold text-white mb-2">挑战成功!</h3>
                             <div className="flex gap-2 mb-6">
                                 {Array.from({length:3}).map((_,i) => (
                                     <span key={i} className={`text-4xl ${i < stars ? 'text-yellow-400' : 'text-slate-600'}`}>★</span>
                                 ))}
                             </div>
                             <button onClick={handleNext} className="px-8 py-3 bg-white text-emerald-900 font-bold rounded-full hover:scale-105 transition-transform shadow-xl">
                                 {currentLevelId === 12 ? '完成通关' : '下一关'}
                             </button>
                        </div>
                    )}
                </div>

                {/* Right: Controls */}
                <div className="w-full md:w-[350px] bg-slate-800 border-l border-slate-700 flex flex-col relative z-20">
                    <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800">
                        <button onClick={onClose} className="text-slate-400 hover:text-white">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
                        </button>
                        <div className="text-yellow-400 font-bold text-lg">{stars} ★</div>
                    </div>

                    <div className="flex-1 p-6 overflow-y-auto custom-scrollbar space-y-6">
                        {/* Hint */}
                        <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-lg text-sm text-blue-200">
                            <div className="flex items-center gap-2 font-bold mb-2 text-blue-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                任务提示
                            </div>
                            {currentLevel.hint}
                        </div>

                        {/* Inputs */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-300 mb-1">① 晶胞实际原子数 (Z)</label>
                                <input 
                                    type="number" 
                                    value={inputZ}
                                    onChange={e => setInputZ(e.target.value)}
                                    className={`w-full bg-slate-900 border-2 rounded-lg px-4 py-3 text-white outline-none font-mono text-lg transition-colors ${showAnswer ? 'border-emerald-500 text-emerald-400' : 'border-slate-600 focus:border-blue-500'}`}
                                    placeholder="输入数值..."
                                />
                            </div>
                            
                            {currentLevelId !== 12 && (
                                <div>
                                    <label className="block text-sm font-bold text-slate-300 mb-1">② 配位数 (Coordination No.)</label>
                                    <input 
                                        type="number" 
                                        value={inputCN}
                                        onChange={e => setInputCN(e.target.value)}
                                        className={`w-full bg-slate-900 border-2 rounded-lg px-4 py-3 text-white outline-none font-mono text-lg transition-colors ${showAnswer ? 'border-emerald-500 text-emerald-400' : 'border-slate-600 focus:border-blue-500'}`}
                                        placeholder="最近邻原子数..."
                                    />
                                </div>
                            )}
                        </div>

                        {/* Feedback */}
                        {gameState === 'failed' && (
                            <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-lg text-center animate-shake">
                                <p className="text-red-400 font-bold mb-3">回答错误！</p>
                                <div className="flex gap-2 justify-center">
                                    <button onClick={() => { setGameState('playing'); setInputZ(''); setInputCN(''); }} className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded text-xs text-white">
                                        重试
                                    </button>
                                    <button onClick={handleShowAnswer} className="px-3 py-1.5 bg-red-600 hover:bg-red-500 rounded text-xs text-white">
                                        查看正确答案
                                    </button>
                                </div>
                            </div>
                        )}
                        
                        <button 
                            onClick={handleSubmit}
                            disabled={gameState !== 'playing'}
                            className={`w-full py-4 rounded-xl font-bold text-lg transition-transform active:scale-95 shadow-lg ${gameState === 'success' ? 'bg-emerald-600 text-white' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-purple-500/30 text-white'}`}
                        >
                            提交答案
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UnitCellGame;
